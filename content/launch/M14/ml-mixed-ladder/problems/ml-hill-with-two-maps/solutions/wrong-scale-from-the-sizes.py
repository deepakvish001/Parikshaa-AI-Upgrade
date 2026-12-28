import sys
import numpy as np


def match_maps(a, b, w):
    total = w.sum()
    ma, mb = w @ a / total, w @ b / total
    s, r = 0.0, np.eye(3)
    if np.ptp(a, axis=0).any() and np.ptp(b, axis=0).any():
        x, y = a - ma, b - mb
        table = (y * w[:, None]).T @ x
        u, size, vt = np.linalg.svd(table)
        sign = np.array([1.0, 1.0, np.sign(np.linalg.det(u) * np.linalg.det(vt))])
        r = (u * sign) @ vt
        s = np.sqrt((w * (y * y).sum(axis=1)).sum() / (w * (x * x).sum(axis=1)).sum())
    move = mb - s * r @ ma
    gap = s * a @ r.T + move - b
    return s, r, move, np.sqrt((w * (gap * gap).sum(axis=1)).sum() / total)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        table = np.array(data[at:at + 7 * n], dtype=np.float64).reshape(n, 7)
        at += 7 * n
        s, r, move, misfit = match_maps(table[:, :3], table[:, 3:6], table[:, 6])
        print("%.6f %.6f" % (s, misfit))
        for row in [r[0], r[1], r[2], move]:
            print(" ".join("%.6f" % (round(float(x), 9) + 0.0) for x in row))


main()
