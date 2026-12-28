import sys
import numpy as np


def enlarge(table, height, width):
    """Bilinear, with cell centres at + 0.5, held inside the table."""
    h, w = table.shape
    y = np.clip((np.arange(height) + 0.5) * h / height - 0.5, 0, h - 1)
    x = np.clip((np.arange(width) + 0.5) * w / width - 0.5, 0, w - 1)
    top, left = np.floor(y).astype(int), np.floor(x).astype(int)
    low, right = np.minimum(top + 1, h - 1), np.minimum(left + 1, w - 1)
    fy, fx = (y - top)[:, None], x - left
    upper = table[top][:, left] * (1 - fx) + table[top][:, right] * fx
    lower = table[low][:, left] * (1 - fx) + table[low][:, right] * fx
    return upper * (1 - fy) + lower * fy


def where_it_looked(maps, W, b, c, height, width):
    others = np.arange(len(W)) != c
    a = np.zeros(len(maps))
    if others.any():
        s = (W @ maps.mean(axis=(1, 2)) + b)[others]
        q = np.exp(s - s.max())
        a = q @ (W[c] - W[others]) / q.sum()

    def finish(weights):
        big = enlarge(np.maximum(np.tensordot(weights, maps, axes=1), 0), height, width)
        most = np.tensordot(weights, maps, axes=1).max()
        return big / most if most > 0 else big

    P, Q = finish(W[c]), finish(a)
    most = np.maximum(P, Q).sum()
    return P, Q, np.minimum(P, Q).sum() / most if most > 0 else 1.0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return data[at - size:at].reshape(shape).copy()

    for _ in range(int(data[0])):
        K, h, w, M, c, height, width = (int(v) for v in take(7))
        maps, W, b = take(K, h, w), take(M, K), take(M)
        P, Q, agree = where_it_looked(maps, W, b, c, height, width)
        print("%.8f" % agree)
        for table in (P, Q):
            for row in table.tolist():
                print(" ".join("%.8f" % v for v in row))


main()
