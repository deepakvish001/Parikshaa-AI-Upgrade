import sys
import numpy as np


def look_back(start, trans, emit, sold, seen, ask):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, M, n, q = [int(x) for x in data[at:at + 4]]
        at += 4
        v = np.array(data[at:at + S * (1 + S + M)], dtype=np.float64)
        at += len(v)
        start = v[:S].copy()
        trans = v[S:S + S * S].reshape(S, S).copy()
        emit = v[S + S * S:].reshape(S, M).copy()
        rest = np.array(data[at:at + 2 * n + q], dtype=np.int64)
        at += len(rest)
        spot, moves = look_back(start, trans, emit, rest[:n].copy(), rest[n:2 * n].copy(), rest[2 * n:].copy())
        for row in list(spot) + list(moves):
            print(" ".join("%.6f" % x for x in row))


main()
