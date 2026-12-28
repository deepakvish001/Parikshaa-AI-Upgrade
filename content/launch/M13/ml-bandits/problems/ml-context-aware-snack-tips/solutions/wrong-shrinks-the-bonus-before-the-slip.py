import sys
import numpy as np


def tip_run(X, ratings, alpha, ridge, lag):
    T, d = X.shape
    K = ratings.shape[1]
    inverse = np.tile(np.eye(d) / ridge, (K, 1, 1))
    q = np.zeros((K, d))
    theta = np.zeros((K, d))
    picks = np.zeros(T, dtype=np.int64)

    def slip(i):
        a, x = picks[i], X[i]
        q[a] += ratings[i, a] * x
        theta[a] = inverse[a] @ q[a]

    for t in range(T):
        if t - 1 - lag >= 0:
            slip(t - 1 - lag)
        x = X[t]
        wide = (inverse @ x) @ x
        score = theta @ x + alpha * np.sqrt(np.maximum(wide, 0.0))
        a = int(np.argmax(score >= score.max() - 1e-9))
        picks[t] = a
        u = inverse[a] @ x
        inverse[a] -= np.outer(u, u) / (1.0 + x @ u)
        theta[a] = inverse[a] @ q[a]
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
