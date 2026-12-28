import sys
import numpy as np


def forecast(t, y, noise, q, mu, s, ell, extra):
    def kernel(a, b):
        return s * np.exp(-0.5 * ((a[:, None] - b[None, :]) / ell) ** 2)

    cov = kernel(t, t) + np.diag(np.full(len(noise), noise.mean()))
    low = np.linalg.cholesky(cov)
    share = kernel(t, q)
    half = np.linalg.solve(low, share)
    gap = np.linalg.solve(low, y - mu)
    mean = mu + half.T @ gap
    var = s - (half * half).sum(axis=0)
    return mean, var, var + extra


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        mu, s, ell, extra = [float(x) for x in data[at + 2:at + 6]]
        at += 6
        t, y, noise = data[at:at + n], data[at + n:at + 2 * n], data[at + 2 * n:at + 3 * n]
        at += 3 * n
        q = data[at:at + m]
        at += m
        for row in zip(*forecast(t, y, noise, q, mu, s, ell, extra)):
            out.append("%.8f %.8f %.8f" % row)
    print("\n".join(out))


main()
