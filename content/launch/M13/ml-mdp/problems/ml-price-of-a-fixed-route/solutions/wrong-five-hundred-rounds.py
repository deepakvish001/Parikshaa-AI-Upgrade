import sys
import numpy as np


def route_price(pi, P, R, end, gamma):
    go = (end == 0).astype(float)[:, None]
    moves = np.einsum("sa,sae->se", pi, P) * go
    pay = np.einsum("sa,sak->sk", pi, R) * go
    V = np.zeros_like(pay)
    for _ in range(500):
        V = pay + gamma * (moves @ V)
    return V


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, A, K, gamma = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        end = np.array(data[at:at + S], dtype=np.int64)
        at += S
        pi = np.array(data[at:at + S * A], dtype=np.float64).reshape(S, A)
        at += S * A
        P = np.array(data[at:at + S * A * S], dtype=np.float64).reshape(S, A, S)
        at += S * A * S
        R = np.array(data[at:at + S * A * K], dtype=np.float64).reshape(S, A, K)
        at += S * A * K
        for row in route_price(pi, P, R, end, gamma):
            print(" ".join("%.6f" % x for x in row))


main()
