import sys
import numpy as np


def check_table(P, R, plan, V, gamma, tol):
    rows = np.arange(len(V))
    look = R[rows, plan] + gamma * (P[rows, plan] @ V)
    gap = np.abs(look - V)
    worst = gap.max()
    square = int(np.flatnonzero(gap > worst - 1e-9)[0])
    return square, worst, worst / (1 - gamma), worst / (1 - gamma) <= tol


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, A = int(data[at]), int(data[at + 1])
        gamma, tol = float(data[at + 2]), float(data[at + 3])
        at += 4
        plan = np.array(data[at:at + S], dtype=np.int64)
        at += S
        V = np.array(data[at:at + S], dtype=np.float64)
        at += S
        P = np.array(data[at:at + S * A * S], dtype=np.float64).reshape(S, A, S)
        at += S * A * S
        R = np.array(data[at:at + S * A], dtype=np.float64).reshape(S, A)
        at += S * A
        square, worst, bound, fine = check_table(P, R, plan, V, gamma, tol)
        print("%d %.6f %.6f %d" % (square, worst, bound, 1 if fine else 0))


main()
