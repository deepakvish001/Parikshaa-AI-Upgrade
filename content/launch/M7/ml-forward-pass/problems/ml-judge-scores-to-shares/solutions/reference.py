import sys
import numpy as np


def scores_to_shares(Z):
    top = Z.max(axis=1, keepdims=True)
    E = np.exp(Z - top)
    P = E / E.sum(axis=1, keepdims=True)
    winner = Z.argmax(axis=1)
    return P, winner


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, c = int(data[at]), int(data[at + 1])
        at += 2
        Z = np.array(data[at:at + n * c], dtype=np.float64).reshape(n, c)
        at += n * c
        P, winner = scores_to_shares(Z)
        for row, w in zip(P, winner):
            print(" ".join("%.6f" % v for v in row), int(w))


main()
