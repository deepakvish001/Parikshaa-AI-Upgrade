import sys
import numpy as np


def tip_run(X, ratings, alpha, ridge, lag):
    X, ratings = X.tolist(), ratings.tolist()
    T, d, K = len(X), len(X[0]), len(ratings[0])
    inv = [[[1.0 / ridge if i == j else 0.0 for j in range(d)] for i in range(d)] for _ in range(K)]
    q = [[0.0] * d for _ in range(K)]
    theta = [[0.0] * d for _ in range(K)]
    picks = []

    def slip(i):
        a, x = picks[i], X[i]
        m = inv[a]
        u = [sum(p * v for p, v in zip(row, x)) for row in m]
        low = 1.0 + sum(p * v for p, v in zip(x, u))
        for r in range(d):
            f = u[r] / low
            m[r] = [p - f * v for p, v in zip(m[r], u)]
        q[a] = [p + ratings[i][a] * v for p, v in zip(q[a], x)]
        theta[a] = [sum(p * v for p, v in zip(row, q[a])) for row in m]

    for t in range(T):
        if t - 1 - lag >= 0:
            slip(t - 1 - lag)
        x = X[t]
        scores = []
        for a in range(K):
            wide = 0.0
            for r, row in enumerate(inv[a]):
                wide += x[r] * sum(p * v for p, v in zip(row, x))
            scores.append(sum(p * v for p, v in zip(theta[a], x)) + alpha * max(wide, 0.0) ** 0.5)
        top = max(scores)
        picks.append(next(a for a in range(K) if scores[a] >= top - 1e-9))
    for i in range(max(0, T - 1 - lag), T):
        slip(i)
    return picks, theta


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, d, K, lag = (int(v) for v in data[at:at + 4])
        alpha, ridge = float(data[at + 4]), float(data[at + 5])
        at += 6
        both = np.array(data[at:at + T * (d + K)], dtype=np.float64).reshape(T, d + K)
        at += T * (d + K)
        picks, theta = tip_run(both[:, :d].copy(), both[:, d:].copy(), alpha, ridge, lag)
        print(" ".join(str(int(p) + 1) for p in picks))
        for row in theta:
            print(" ".join("%.6f" % (v + 0.0) for v in row))


main()
