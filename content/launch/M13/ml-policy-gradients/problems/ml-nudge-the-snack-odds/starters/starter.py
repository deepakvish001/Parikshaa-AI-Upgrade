import sys
import numpy as np


def nudge(theta, seen, picks, points):
    return 0.0, np.zeros(theta.shape)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, d = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        theta = np.array(data[at:at + k * d], dtype=np.float64).reshape(k, d)
        at += k * d
        log = np.array(data[at:at + n * (d + 2)], dtype=np.float64).reshape(n, d + 2)
        at += n * (d + 2)
        value, grad = nudge(theta, log[:, :d].copy(), log[:, d].astype(np.int64), log[:, d + 1].copy())
        print("%.8f" % value)
        for row in grad:
            print(" ".join("%.8f" % x for x in row))


main()
