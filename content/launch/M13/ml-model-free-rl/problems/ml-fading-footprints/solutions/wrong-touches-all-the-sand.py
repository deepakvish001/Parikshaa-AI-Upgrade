import sys
import numpy as np


def hunt_scores(S, moves, points, alpha, gamma, lam):
    V = np.zeros(S)
    e = np.zeros(S)
    for (s, z), r in zip(moves, points):
        d = r - V[s]
        if z >= 0:
            d += gamma * V[z]
        e[s] += 1
        V += alpha * d * e
        if z < 0:
            e[:] = 0
        else:
            e *= gamma * lam
    return V


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, n = int(data[at]), int(data[at + 1])
        alpha, gamma, lam = (float(x) for x in data[at + 2:at + 5])
        at += 5
        rows = np.array(data[at:at + 3 * n], dtype=np.int64).reshape(n, 3)
        at += 3 * n
        V = hunt_scores(S, rows[:, [0, 2]], rows[:, 1].astype(np.float64), alpha, gamma, lam)
        print(" ".join("%.6f" % x for x in V))


main()
