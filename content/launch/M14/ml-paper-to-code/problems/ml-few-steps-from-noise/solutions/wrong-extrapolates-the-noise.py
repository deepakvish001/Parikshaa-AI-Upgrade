import sys
import numpy as np


def schedule(t, b0, b1):
    log_alpha = -(b1 - b0) / 4 * t ** 2 - b0 / 2 * t
    sigma = np.sqrt(-np.expm1(2 * log_alpha))
    return np.exp(log_alpha), sigma, log_alpha - np.log(sigma)


def times(M, b0, b1, t_end, rho):
    first = schedule(1.0, b0, b1)[2]
    last = schedule(t_end, b0, b1)[2]
    lam = first + (last - first) * (np.arange(M + 1) / M) ** rho
    q = np.log1p(np.exp(-2 * lam))
    return 2 * q / (b0 + np.sqrt(b0 * b0 + 2 * (b1 - b0) * q))


def data_prediction(X, alpha, sigma, C, w, s):
    v = alpha ** 2 * s ** 2 + sigma ** 2
    A = alpha * C
    far = (X * X).sum(axis=1)[:, None] - 2 * X @ A.T + (A * A).sum(axis=1)
    logs = np.log(w) - far / (2 * v)
    p = np.exp(logs - logs.max(axis=1, keepdims=True))
    p /= p.sum(axis=1, keepdims=True)
    noise = sigma / v * (X - p @ A)
    return (X - sigma * noise) / alpha


def sample(X, C, w, s, M, b0, b1, t_end, rho):
    clock = times(M, b0, b1, t_end, rho)
    alpha, sigma, lam = schedule(clock, b0, b1)
    h = np.diff(lam)
    means = []
    older = None
    for i in range(M):
        g = data_prediction(X, alpha[i], sigma[i], C, w, s)
        D = g
        if i > 0:
            r = h[i - 1] / h[i]
            z = (X - alpha[i] * g) / sigma[i]
            D = (X - sigma[i] * (z + (z - older) / (2 * r))) / alpha[i]
        older = (X - alpha[i] * g) / sigma[i]
        X = sigma[i + 1] / sigma[i] * X - alpha[i + 1] * np.expm1(-h[i]) * D
        means.append((X * X).mean())
    X = data_prediction(X, alpha[M], sigma[M], C, w, s)
    means.append((X * X).mean())
    return clock, means, X


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        B, K, d, M = (int(x) for x in data[at:at + 4])
        b0, b1, t_end, rho, s = (float(x) for x in data[at + 4:at + 9])
        at += 9
        table = np.array(data[at:at + K * (d + 1)], dtype=np.float64).reshape(K, d + 1)
        at += K * (d + 1)
        X = np.array(data[at:at + B * d], dtype=np.float64).reshape(B, d)
        at += B * d
        clock, means, final = sample(X, table[:, 1:], table[:, 0], s, M, b0, b1, t_end, rho)
        for row in (clock, means, final[0], final[-1]):
            print(" ".join("%.8f" % x for x in row))


main()
