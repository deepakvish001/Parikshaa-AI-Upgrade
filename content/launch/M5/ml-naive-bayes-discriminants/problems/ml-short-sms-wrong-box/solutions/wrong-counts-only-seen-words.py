import sys
import numpy as np


def sort_messages(counts, box, K, alpha, new):
    n, V = counts.shape
    words = np.zeros((K, V))
    np.add.at(words, box, counts)
    total = words.sum(axis=1, keepdims=True)
    chance = (words + alpha) / (total + alpha * (words > 0).sum(axis=1, keepdims=True))
    prior = np.bincount(box, minlength=K) / n
    scores = np.log(prior) + new @ np.log(chance).T
    top = scores.max(axis=1, keepdims=True)
    pick = np.argmax(scores >= top - 1e-9, axis=1)
    return pick, scores[np.arange(len(new)), pick]


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, V, K, m = (int(x) for x in data[at:at + 4])
        alpha = float(data[at + 4])
        at += 5
        counts = np.array(data[at:at + n * V], dtype=np.int64).reshape(n, V)
        at += n * V
        box = np.array(data[at:at + n], dtype=np.int64)
        at += n
        new = np.array(data[at:at + m * V], dtype=np.int64).reshape(m, V)
        at += m * V
        pick, score = sort_messages(counts, box, K, alpha, new)
        for p, s in zip(pick, score):
            out.append("%d %.6f" % (p, s))
    print("\n".join(out))


main()
