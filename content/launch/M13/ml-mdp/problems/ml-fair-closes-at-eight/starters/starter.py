import sys
import numpy as np


def plan_until_close(P, R, crowd, closing, gamma):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, A, T, gamma = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        crowd = np.array(data[at:at + T], dtype=np.int64)
        at += T
        P = np.array(data[at:at + S * A * S], dtype=np.float64).reshape(S, A, S) / 100
        at += S * A * S
        R = np.array(data[at:at + S * A], dtype=np.int64).reshape(S, A)
        at += S * A
        closing = np.array(data[at:at + S], dtype=np.int64)
        at += S
        first, moves = plan_until_close(P, R, crowd, closing, gamma)
        print(" ".join("%.6f" % (v + 0.0) for v in first))
        for row in moves:
            print(" ".join(str(int(a)) for a in row))


main()
