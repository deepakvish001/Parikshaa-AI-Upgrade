import sys
import numpy as np


def best_in_reach(X, lam, B, tol, rounds):
    W = np.zeros_like(B)
    R = B.copy()
    P = B.copy()
    rr = np.einsum("ij,ij->j", R, R)
    goal = tol * np.sqrt(rr)
    for _ in range(rounds):
        go = np.sqrt(rr) > goal
        if not go.any():
            break
        go = rr > 1e-22 * (1 + goal)
        Q = P[:, go]
        MQ = X.T @ (X @ Q) + lam * Q
        step = rr[go] / np.einsum("ij,ij->j", Q, MQ)
        W[:, go] += step * Q
        R[:, go] -= step * MQ
        fresh = np.einsum("ij,ij->j", R[:, go], R[:, go])
        P[:, go] = R[:, go] + (fresh / rr[go]) * Q
        rr[go] = fresh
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
