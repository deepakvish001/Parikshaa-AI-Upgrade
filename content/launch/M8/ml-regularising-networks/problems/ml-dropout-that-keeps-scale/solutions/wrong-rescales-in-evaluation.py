import sys
import numpy as np


def drop_and_rescale(x, draws, rate, training):
    if not training:
        return x * (1.0 - rate)
    return np.where(draws >= rate, x / (1.0 - rate), 0.0)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, rate = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        x = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        draws = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        for training in (True, False):
            y = drop_and_rescale(x, draws, rate, training)
            for row in y.tolist():
                print(" ".join("%.8f" % v for v in row))


main()
