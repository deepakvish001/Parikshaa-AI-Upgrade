import sys
import numpy as np


def inverse_fourth_root(M):
    q, Q = np.linalg.eigh(M)
    return (Q * q ** -0.25) @ Q.T


def direction(grads, eps):
    n = grads[-1].shape[1]
    S = np.hstack(grads)
    K = S.T @ S
    G = grads[-1]
    left = G * eps ** -0.25
    if len(grads) > 1:
        B = np.hstack(grads[:-1])
        q, Q = np.linalg.eigh(B.T @ B)
        keep = q > 1e-9 * q[-1]
        U = B @ Q[:, keep] / np.sqrt(q[keep])
        left = left + (U * ((eps + q[keep]) ** -0.25 - eps ** -0.25)) @ (U.T @ G)
    R = eps * np.eye(n) + sum(H.T @ H for H in grads[:-1])
    return left @ inverse_fourth_root(R)


def train(A, Y, eta, eps, T):
    N = len(A)
    W = np.zeros((A.shape[1], Y.shape[1]))
    grads, report = [], []
    for _ in range(T):
        E = A @ W - Y
        grads.append(A.T @ E / N)
        D = direction(grads, eps)
        report.append(((E * E).sum() / (2 * N), np.sqrt((D * D).sum())))
        W = W - eta * D
    E = A @ W - Y
    return report, (E * E).sum() / (2 * N), W


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, m, n, T = (int(x) for x in data[at:at + 4])
        eta, eps = float(data[at + 4]), float(data[at + 5])
        at += 6
        A = np.array(data[at:at + N * m], dtype=np.float64).reshape(N, m)
        at += N * m
        Y = np.array(data[at:at + N * n], dtype=np.float64).reshape(N, n)
        at += N * n
        report, final, W = train(A, Y, eta, eps, T)
        for loss, size in report:
            print("%.8f %.8f" % (loss, size))
        print("%.8f" % final)
        print(" ".join("%.8f" % w for w in W[0]))
        print(" ".join("%.8f" % w for w in W[-1]))


main()
