import sys
import numpy as np


def shares_and_change(Z, V, tau):
    E = np.exp((Z - Z.max(axis=1, keepdims=True)) / tau)
    P = E / E.sum(axis=1, keepdims=True)
    mean = (P * V).sum(axis=1, keepdims=True)
    return P, P * (1 - P) * V / tau


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, k, tau = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        both = np.array(data[at:at + 2 * n * k], dtype=np.float64).reshape(2, n, k)
        at += 2 * n * k
        P, D = shares_and_change(both[0].copy(), both[1].copy(), tau)
        for p, c in zip(P, D):
            out.append(" ".join("%.9f" % x for x in p))
            out.append(" ".join("%.9f" % x for x in c))
    print("\n".join(out))


main()
