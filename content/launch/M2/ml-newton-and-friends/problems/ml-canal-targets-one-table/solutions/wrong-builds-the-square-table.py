import sys
import numpy as np


def best_in_reach(X, lam, B, tol, rounds):
    d, k = B.shape
    M = X.T @ X + lam * np.eye(d)
    W = np.zeros((d, k))
    for c in range(k):
        b = B[:, c]; w = np.zeros(d); r = b.copy(); p = r.copy(); rr = r @ r; goal = tol * np.sqrt(rr)
        for _ in range(rounds):
            if np.sqrt(rr) <= goal: break
            q = M @ p; s = rr / (p @ q); w += s * p; r -= s * q; f = r @ r; p = r + f / rr * p; rr = f
        W[:, c] = w
    return W


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        lam, tol, rounds = float(data[at + 3]), float(data[at + 4]), int(data[at + 5])
        at += 6
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        B = np.array(data[at:at + k * d], dtype=np.float64).reshape(k, d).T
        at += k * d
        W = best_in_reach(X, lam, B, tol, rounds)
        for j in range(k):
            w = W[:, j]
            print(" ".join("%.9f" % v for v in [*w[:6], np.sqrt(w @ w)]))


main()
