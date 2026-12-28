import sys
import numpy as np


def blend_advisers(X, y, village, lams, mu, new_X):
    n, B = len(y), len(lams)
    U, s, Vt = np.linalg.svd(X, full_matrices=False)
    keep = s[:, None] ** 2 / (s[:, None] ** 2 + lams)
    Uy = U.T @ y
    miss = y[:, None] - U @ (keep * Uy[:, None])
    fair = np.empty((n, B))
    order = np.argsort(village, kind="stable")
    ends = np.cumsum(np.bincount(village))
    for rows in np.split(order, ends[:-1]):
        Uv = U[rows]
        block = (Uv * keep.T[:, None, :]) @ Uv.T
        left = np.eye(len(rows)) - block
        fair[rows] = np.linalg.solve(left, miss[rows].T[:, :, None])[:, :, 0].T
    P = y[:, None] - fair
    errors = np.sqrt((fair**2).mean(axis=0))

    # with weights that add to 1 the miss of the mix is fair @ w
    Q = fair.T @ fair + mu * np.eye(B)
    best, w = np.inf, None
    for mask in range(1, 2**B):
        S = [b for b in range(B) if mask >> b & 1]
        z = np.linalg.solve(Q[np.ix_(S, S)], np.ones(len(S)))
        if z.min() < 0:
            continue
        cost = 1 / z.sum()
        if cost < best:
            best, w = cost, np.zeros(B)
            w[S] = z / z.sum()
    w = np.eye(B)[np.argmin(errors)]
    beta = Vt.T @ (s[:, None] / (s[:, None] ** 2 + lams) * Uy[:, None])
    return errors, w, new_X @ beta @ w


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, d, K, B, q = (int(v) for v in data[at:at + 5])
        mu = float(data[at + 5])
        at += 6
        lams = data[at:at + B].copy()
        at += B
        table = data[at:at + n * (d + 2)].reshape(n, d + 2)
        at += n * (d + 2)
        new_X = data[at:at + q * d].reshape(q, d).copy()
        at += q * d
        got = blend_advisers(table[:, :d].copy(), table[:, d].copy(), table[:, d + 1].astype(np.int64), lams, mu, new_X)
        for row in got:
            print(" ".join("%.6f" % (v + 0.0) for v in row))


main()
