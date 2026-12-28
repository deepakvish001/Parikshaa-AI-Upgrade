import sys
import numpy as np


def trim_weights(X, y, cut):
    n, d = X.shape
    G, c, yy = X.T @ X, X.T @ y, y @ y
    left = list(range(d))
    w = np.linalg.solve(G, c)
    now = (yy - c @ w) / n
    order, rises = [], []
    for _ in range(cut):
        tried = []
        for j in left:
            k = [a for a in left if a != j]
            v = np.linalg.solve(G[np.ix_(k, k)], c[k]) if k else np.zeros(0)
            tried.append(((yy - c[k] @ v) / n, v))
        low = min(e for e, _ in tried)
        at = next(i for i, (e, _) in enumerate(tried) if e <= low + 1e-7)
        order.append(left.pop(at))
        rises.append(tried[at][0] - now)
        now, w = tried[at]
    full = np.zeros(d)
    full[left] = w
    return order, rises, full


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, d, cut = (int(v) for v in data[at:at + 3])
        at += 3
        rows = data[at:at + n * (d + 1)].reshape(n, d + 1)
        at += n * (d + 1)
        order, rises, w = trim_weights(rows[:, :d], rows[:, d], cut)
        print(" ".join(str(int(v)) for v in order))
        print(" ".join("%.6f" % v for v in rises))
        print(" ".join("%.6f" % v for v in w))


main()
