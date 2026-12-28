import sys
import numpy as np


def look_ahead(P, R, V, home, gamma):
    after = np.where(home == 1, 0.0, V)
    likely = P.argmax(axis=2)[:, :, None]
    Q = np.take_along_axis(R, likely, axis=2)[:, :, 0] + gamma * (P @ after)
    Q[home == 1] = 0.0
    return Q


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, A, gamma = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        home = np.array(data[at:at + S], dtype=np.int64)
        at += S
        V = np.array(data[at:at + S], dtype=np.float64)
        at += S
        size = S * A * S
        P = np.array(data[at:at + size], dtype=np.float64).reshape(S, A, S)
        at += size
        R = np.array(data[at:at + size], dtype=np.float64).reshape(S, A, S)
        at += size
        for row in look_ahead(P, R, V, home, gamma):
            print(" ".join("%.6f" % x for x in row))


main()
