import sys
import numpy as np

CLOSE = 0.0000001


def settle_scores(P, R, gamma, close):
    V = np.zeros(len(R))
        while True:
            new = (R + gamma * (P @ V)).max(axis=1)
            change = (new - V).max()
            V = new
            if change <= close:
                break
        total = R + gamma * (P @ V)
        levers = np.argmax(total >= total.max(axis=1, keepdims=True) - 0.001, axis=1)
        return V, levers


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, A, gamma = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        P = np.array(data[at:at + S * A * S], dtype=np.float64).reshape(S, A, S) / 100
        at += S * A * S
        R = np.array(data[at:at + S * A], dtype=np.float64).reshape(S, A)
        at += S * A
        V, levers = settle_scores(P, R, gamma, CLOSE)
        print(" ".join("%.6f" % (v + 0.0) for v in V))
        print(" ".join(str(int(a)) for a in levers))


main()
