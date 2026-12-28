import sys
import numpy as np


def count_work(P, G):
    last = P + G - 1
    before = P - 1
    tokens_without = G * P + G * (G - 1) // 2
    scores_with = last * (last + 1) // 2
    upto = np.zeros(len(P), dtype=np.int64)
    under = np.zeros(len(P), dtype=np.int64)
    for r in range(len(P)):
        for size in range(int(P[r]), int(last[r]) + 1):
            upto[r] += size * (size + 1) // 2
    return np.stack([last, tokens_without, scores_with, upto - under], axis=1)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    pairs = data[1:].reshape(-1, 2)
    table = count_work(pairs[:, 0].copy(), pairs[:, 1].copy())
    print("\n".join(" ".join(str(int(v)) for v in row) for row in table))


main()
