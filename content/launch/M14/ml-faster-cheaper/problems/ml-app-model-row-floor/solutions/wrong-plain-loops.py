import sys
import numpy as np


def lighten(W, keep, r, X):
    m, n = W.shape
    rows = W.tolist()
    stays = [[False] * n for _ in range(m)]
    for i in range(m):
        for j in sorted(range(n), key=lambda j: -abs(rows[i][j]))[:r]:
            stays[i][j] = True
    rest = [(-abs(rows[i][j]), i, j) for i in range(m) for j in range(n) if not stays[i][j]]
    for _, i, j in sorted(rest)[:keep - m * r]:
        stays[i][j] = True
    new = [[v if s else 0.0 for v, s in zip(row, kept)] for row, kept in zip(rows, stays)]
    total = 0.0
    for x in X.tolist():
        for old, light in zip(rows, new):
            before = sum(w * v for w, v in zip(old, x))
            after = sum(w * v for w, v in zip(light, x))
            total += (before - after) ** 2
    return np.array(new), (m * n - keep) * len(X), total / (len(X) * m)


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        m, n, b, keep, r = (int(v) for v in data[at:at + 5])
        at += 5
        W = np.array(data[at:at + m * n], dtype=np.float64).reshape(m, n)
        at += m * n
        X = np.array(data[at:at + b * n], dtype=np.float64).reshape(b, n)
        at += b * n
        new, saved, loss = lighten(W, keep, r, X)
        out.append("%d %.6f" % (saved, loss))
        for row in new.tolist():
            out.append(" ".join("%g" % v for v in row))
    print("\n".join(out))


main()
