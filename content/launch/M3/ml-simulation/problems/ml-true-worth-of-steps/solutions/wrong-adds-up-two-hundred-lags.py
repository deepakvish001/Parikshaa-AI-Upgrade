import sys
import numpy as np


def worth_of_days(F, f):
    w = F[0].sum(axis=1)
    pi = w / w.sum()
    g = f - pi @ f
    P = F / w[:, None]
    A = np.eye(len(f)) - P + pi
    h = np.zeros((len(F), len(f)))
    step = np.tile(g, (len(F), 1))
    for _ in range(200):
        h += step
        step = np.einsum("mij,mj->mi", P, step)
    v = (2 * h - g) @ (pi * g)
    c = v / (pi @ (g * g))
    best = int(np.argmax(c <= c.min() + 1e-6))
    return v, c, best


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, k = int(data[at]), int(data[at + 1])
        at += 2
        f = np.array(data[at:at + k], dtype=np.float64)
        at += k
        F = np.array(data[at:at + m * k * k], dtype=np.int64).reshape(m, k, k)
        at += m * k * k
        v, c, best = worth_of_days(F, f)
        print(" ".join("%.8f" % x for x in v))
        print(" ".join("%.8f" % x for x in c))
        print(best)


main()
