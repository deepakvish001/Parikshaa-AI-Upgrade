import sys
import numpy as np


def around_average(scores):
    n = scores.shape[0]
    mean = np.full(scores.shape[1], scores.mean())
    centred = scores - mean
    spread = centred.T @ centred / max(n - 1, 1)
    return mean, centred, spread


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        scores = data[at:at + n * d].reshape(n, d)
        at += n * d
        mean, centred, spread = around_average(scores)
        for row in [mean] + list(centred) + list(spread):
            print(" ".join("%.6f" % v for v in row))


main()
