import sys
import numpy as np


def landmark_gp(t, y, z, new, s, ell, v):
    def kernel(a, b):
        return s * np.exp(-0.5 * ((a[:, None] - b[None, :]) / ell) ** 2)

    n, m = len(t), len(z)
    low = np.linalg.cholesky(kernel(z, z))
    B = np.linalg.solve(low, kernel(z, t))
    P = np.linalg.solve(low, kernel(z, new))
    S = v * np.eye(m) + B @ B.T
    tri = np.linalg.cholesky(S)
    c = np.linalg.solve(tri, B @ y)
    G = np.linalg.solve(tri, P)
    fit = (y @ y - c @ c) / v
    logdet = 2.0 * np.log(np.diag(tri)).sum() + (n - m) * np.log(v)
    value = -0.5 * (fit + logdet + n * np.log(2.0 * np.pi))
    mean = G.T @ c
    var = s - (P * P).sum(axis=0) + v * (G * G).sum(axis=0)
    return value, mean, var


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, m, r = [int(x) for x in data[at:at + 3]]
        s, ell, v = [float(x) for x in data[at + 3:at + 6]]
        at += 6
        t, y = data[at:at + n], data[at + n:at + 2 * n]
        at += 2 * n
        z, new = data[at:at + m], data[at + m:at + m + r]
        at += m + r
        value, mean, var = landmark_gp(t, y, z, new, s, ell, v)
        out.append("%.8f" % value)
        for a, b in zip(mean, var):
            out.append("%.8f %.8f" % (a, b))
    print("\n".join(out))


main()
