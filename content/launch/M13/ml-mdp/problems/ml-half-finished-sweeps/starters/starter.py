import sys
import numpy as np


def run_plan(P, R, gamma, V, plan):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, A, gamma, q = int(data[at]), int(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        P = np.array(data[at:at + S * A * S], dtype=np.float64).reshape(S, A, S) / 100
        at += S * A * S
        R = np.array(data[at:at + S * A], dtype=np.int64).reshape(S, A)
        at += S * A
        V = np.array(data[at:at + S], dtype=np.int64)
        at += S
        plan = [(data[at + 2 * i], int(data[at + 2 * i + 1])) for i in range(q)]
        at += 2 * q
        for row in run_plan(P, R, gamma, V, plan):
            print(" ".join("%.6f" % (round(float(v), 6) + 0.0) for v in row))


main()
