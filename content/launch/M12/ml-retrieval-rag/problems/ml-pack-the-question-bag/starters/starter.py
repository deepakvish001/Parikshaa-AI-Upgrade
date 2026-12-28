import sys
import numpy as np


def pack_bag(first, question, words, count, book, m, budget, tag, cap):
    return 0, []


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
