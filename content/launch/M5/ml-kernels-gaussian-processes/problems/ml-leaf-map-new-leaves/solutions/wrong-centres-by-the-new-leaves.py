import sys
import numpy as np


def map_leaves(old, new, gamma, k):
    def kernel(a, b):
        d2 = (a * a).sum(1)[:, None] + (b * b).sum(1)[None, :] - 2.0 * a @ b.T
        return np.exp(-gamma * np.maximum(d2, 0.0))

    K = kernel(old, old)
    col = K.mean(axis=0)
    grand = col.mean()
    values, vectors = np.linalg.eigh(K - col[None, :] - col[:, None] + grand)
    lam = values[::-1][:k]
    V = vectors[:, ::-1][:, :k]
    V = V * np.where(V[0] < 0, -1.0, 1.0)
    R = kernel(new, old)
    R = R - R.mean(axis=1, keepdims=True) - R.mean(axis=0, keepdims=True) + R.mean()
    return lam, R @ V / np.sqrt(lam)


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, m, d, k = [int(x) for x in data[at:at + 4]]
        gamma = float(data[at + 4])
        at += 5
        old = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        new = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        spread, place = map_leaves(old, new, gamma, k)
        out.append(" ".join("%.8f" % x for x in spread))
        for row in place:
            out.append(" ".join("%.8f" % x for x in row))
    print("\n".join(out))


main()
