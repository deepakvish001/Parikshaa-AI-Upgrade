import sys
import numpy as np
from statistics import NormalDist


def wave_predict(X, y, new, kind, gamma, lam, U):
    if kind == "square":
        normal = NormalDist()
        W = np.sqrt(2.0 * gamma) * np.array([[normal.inv_cdf(float(u)) for u in row] for row in U])
    elif kind == "peak":
        W = gamma * np.tan(np.pi * (U - 0.5))
    else:
        W = -gamma * np.sign(U - 0.5) * np.log(1.0 - 2.0 * np.abs(U - 0.5))

    def waves(A):
        P = A @ W.T
        return np.hstack([np.cos(P), np.sin(P)]) / np.sqrt(len(W))

    Z = waves(X)
    w = np.linalg.solve(Z.T @ Z + lam * np.eye(Z.shape[1]), Z.T @ y)
    return waves(new) @ w


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, m, d, D = [int(x) for x in data[at:at + 4]]
        kind, gamma, lam = data[at + 4], float(data[at + 5]), float(data[at + 6])
        at += 7
        rows = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        new = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        U = np.array(data[at:at + D * d], dtype=np.float64).reshape(D, d)
        at += D * d
        out += ["%.8f" % x for x in wave_predict(rows[:, :d], rows[:, d], new, kind, gamma, lam, U)]
    print("\n".join(out))


main()
