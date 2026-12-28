import sys
import numpy as np


def count_work(P, G):
    last = P + G - 1
    before = P - 1
    tokens_without = G * P + G * (G - 1) // 2
    scores_with = last * (last + 1) // 2
    upto = last * (last + 1) * (last + 2) / 6
    under = before * (before + 1) * (before + 2) / 6
    return np.stack([last, tokens_without, scores_with, np.rint(upto - under).astype(np.int64)], axis=1)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    pairs = data[1:].reshape(-1, 2)
    table = count_work(pairs[:, 0].copy(), pairs[:, 1].copy())
    print("\n".join(" ".join(str(int(v)) for v in row) for row in table))


main()
