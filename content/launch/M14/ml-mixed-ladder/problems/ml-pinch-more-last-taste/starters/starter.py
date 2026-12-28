import sys
import math
import numpy as np


def pinch_effect(x, steps):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        x = np.array(data[at:at + n], dtype=np.float64)
        at += n
        steps = []
        for _ in range(m):
            steps.append((data[at], int(data[at + 1]), int(data[at + 2])))
            at += 3
        last, pulls = pinch_effect(x, steps)
        print(" ".join("%.6f" % v for v in [last] + list(pulls)))


main()
