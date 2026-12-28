import sys
import numpy as np


def fair_mistakes(truth, guess, k):
    size = np.bincount(truth, minlength=k)
    present = size > 0
    weights = np.zeros(k)
    weights[present] = len(truth) / (present.sum() * size[present])
    each = weights[truth]
    return weights, weights[guess][truth != guess].sum() / each.sum()


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        weights, share = fair_mistakes(data[at:at + n], data[at + n:at + 2 * n], k)
        at += 2 * n
        print(" ".join("%.6f" % w for w in weights))
        print("%.6f" % share)


main()
