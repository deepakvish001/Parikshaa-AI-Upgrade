import sys
import numpy as np


def view_of_cells(n, layers, cells):
    nothing = n + 1
    lo = np.arange(n)
    hi = np.arange(n)
    field, jump, centre = 1, 1, 0.0
    for k, s, p, d in layers.tolist():
        m = len(lo)
        size = (m + 2 * p - d * (k - 1) - 1) // s + 1
        places = np.arange(size)[:, None] * s - p + d * np.arange(k)
        real = (places >= 0) & (places < m)
        inside = np.clip(places, 0, m - 1)
        lo = np.where(real, lo[inside], nothing).min(axis=1)
        hi = np.where(real, hi[inside], -1).max(axis=1)
        field += d * (k - 1) * jump
        centre += (d * (k - 1) / 2 - p) * jump
        jump *= s
    left = np.rint(centre - (field - 1) / 2 + cells * jump).astype(np.int64)
    box = np.stack([np.clip(left, 0, n - 1), np.clip(left + field - 1, 0, n - 1)], axis=1)
    return len(lo), field, jump, centre, box


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, L, q = (int(v) for v in data[at:at + 3])
        at += 3
        layers = data[at:at + 4 * L].reshape(L, 4)
        at += 4 * L
        cells = data[at:at + q]
        at += q
        size, field, jump, centre, box = view_of_cells(n, layers, cells)
        out.append("%d %d %d %.6f" % (size, field, jump, centre))
        for a, b in box.tolist():
            out.append("%d %d" % (a, b))
    print("\n".join(out))


main()
