import sys
import numpy as np


def first_good_steps(X, y, W, s0, q, c, most):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, p = (int(x) for x in data[at:at + 3])
        s0, q, c = (float(x) for x in data[at + 3:at + 6])
        most = int(data[at + 6])
        at += 7
        rows = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        W = np.array(data[at:at + p * d], dtype=np.float64).reshape(p, d)
        at += p * d
        steps, losses = first_good_steps(rows[:, :-1], rows[:, -1], W, s0, q, c, most)
        for s, f in zip(steps, losses):
            print("%.9f %.9f" % (s, f))


main()
