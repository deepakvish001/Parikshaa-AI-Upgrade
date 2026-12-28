import sys
import numpy as np


def rebuild_line(X, y, alpha, cap):
    w = (alpha * y) @ X
    plain = X @ w
    own = y - plain
    idle = alpha < 1e-7
    full = ~idle & (alpha > cap - 1e-7)
    free = ~idle & ~full
    if free.any():
        b = own[free].mean()
    else:
        lower = (idle & (y > 0)) | (full & (y < 0))
        low, high = own[idle & (y > 0)], own[idle & (y < 0)]
        b = (low.max() + high.min()) / 2 if len(low) and len(high) else (own[y > 0].mean() + own[y < 0].mean()) / 2
    kinds = np.zeros(len(y), dtype=np.int64)
    kinds[free] = 1
    kinds[full] = np.where(y * (plain + b) > 0, 2, 3)[full]
    return w, b, kinds


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        table = np.array(data[at:at + n * (d + 3)], dtype=np.float64).reshape(n, d + 3)
        at += n * (d + 3)
        w, b, kinds = rebuild_line(table[:, :d].copy(), table[:, d].copy(), table[:, d + 1].copy(), table[:, d + 2].copy())
        print(" ".join("%.9f" % (v + 0.0) for v in [b, *w]))
        print(" ".join(str(int(v)) for v in kinds))


main()
