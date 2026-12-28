import sys
import numpy as np


def pack_bag(first, question, words, count, book, m, budget, tag, cap):
    short = np.argsort(-first, kind="stable")[:m]
    dots = words[short] @ question.T
    real = np.arange(words.shape[1]) < count[short][:, None]
    dots = np.where(real[:, :, None], dots, np.iinfo(np.int64).min)
    score = dots.max(axis=1).sum(axis=1)
    taken, used, per_book = [], 0, {}
    for i in short[np.argsort(-score, kind="stable")].tolist():
        cost = int(count[i]) + tag
        b = int(book[i])
        if used + cost > budget or per_book.get(b, 0) >= cap:
            continue
        used += cost
        per_book[b] = per_book.get(b, 0) + 1
        taken.append(i)
    return used, taken[0::2] + taken[1::2][::-1]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, L, d, a, m, budget, tag, cap = (int(x) for x in data[at:at + 8])
        at += 8
        question = data[at:at + a * d].reshape(a, d)
        at += a * d
        rows = data[at:at + n * (3 + L * d)].reshape(n, 3 + L * d)
        at += n * (3 + L * d)
        words = rows[:, 3:].reshape(n, L, d)
        used, ids = pack_bag(rows[:, 0], question, words, rows[:, 2], rows[:, 1], m, budget, tag, cap)
        print(used, *ids)


main()
