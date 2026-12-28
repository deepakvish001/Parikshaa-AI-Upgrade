import sys
import numpy as np


def rebuild(R, C):
    pass


def clipped(U, d):
    pass


def train(X, grads, cap, d, eps1, eps2):
    pass


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        shape = tuple(int(v) for v in rows[at].split()[1:])
        steps, cap, d, eps1, eps2 = [float(v) for v in rows[at + 1].split()]
        steps = int(steps)
        X = np.array(rows[at + 2].split(), dtype=np.float64).reshape(shape)
        grads = np.array([row.split() for row in rows[at + 3:at + 3 + steps]], dtype=np.float64).reshape((steps,) + shape)
        at += 3 + steps
        rates, sizes, last = train(X, grads, cap, d, eps1, eps2)
        for a, b in zip(rates, sizes):
            print("%.8f %.8f" % (a, b))
        print(" ".join("%.8f" % v for v in last.reshape(-1)))


main()
