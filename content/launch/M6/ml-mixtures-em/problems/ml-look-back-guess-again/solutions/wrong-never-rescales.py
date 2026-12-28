import sys
import numpy as np


def look_back(start, trans, emit, sold, seen, ask):
    n, S = len(sold), len(start)
    fits = emit[:, sold].T.copy()
    known = seen >= 0
    fits[known] *= np.eye(S)[seen[known]]
    past, after = np.empty((n, S)), np.ones((n, S))
    scale = np.empty(n)
    now = start * fits[0]
    for t in range(n):
        if t:
            now = (past[t - 1] @ trans) * fits[t]
        scale[t] = 1.0
        past[t] = now / scale[t]
    for t in range(n - 2, -1, -1):
        after[t] = trans @ (fits[t + 1] * after[t + 1]) / scale[t + 1]
    with np.errstate(all="ignore"):
        whole = past[-1].sum()
        spot = past * after / whole
        ahead = fits[1:] * after[1:] / whole
        moves = trans * (past[:-1].T @ ahead)
    return spot[ask], moves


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
