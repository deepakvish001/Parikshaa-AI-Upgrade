import sys
import numpy as np


def honest_choice(x, y, fold, k, brakes):
    n = len(x)
    size = np.bincount(fold, minlength=k)
    xx = np.bincount(fold, weights=x * x, minlength=k)
    xy = np.bincount(fold, weights=x * y, minlength=k)
    yy = np.bincount(fold, weights=y * y, minlength=k)

    def slopes(top, bottom):
        bottom = bottom[..., None] + brakes
        return np.where(bottom > 0, top[..., None] / np.where(bottom > 0, bottom, 1.0), 0.0)

    def pick(errors):
        close = errors <= errors.min(axis=-1, keepdims=True) + 0.000001
        return np.argmax(np.where(close, brakes, -1), axis=-1)

    out_xx, out_xy = xx.sum() - xx, xy.sum() - xy
    w = slopes(out_xy, out_xx)
    outer = yy[:, None] - 2 * w * xy[:, None] + w * w * xx[:, None]

    w = slopes(out_xy[:, None] - xy, out_xx[:, None] - xx)
    inner = yy[None, :, None] - 2 * w * xy[None, :, None] + w * w * xx[None, :, None]
    inner[np.arange(k), np.arange(k)] = 0.0
    inner = inner.sum(axis=1) / (n - size)[:, None]

    chosen = np.full(k, int(pick(outer.sum(axis=0) / n)))
    honest = outer[np.arange(k), chosen].sum() / n
    easy = outer.sum(axis=0) / n
    best = int(pick(easy))
    return brakes[chosen], honest, brakes[best], easy[best]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k, m = (int(v) for v in data[at:at + 3])
        at += 3
        brakes = data[at:at + m].copy()
        at += m
        x, y, fold = (data[at + i * n:at + (i + 1) * n].copy() for i in range(3))
        at += 3 * n
        picked, honest, best, easy = honest_choice(x, y, fold, k, brakes)
        print(" ".join(str(int(v)) for v in picked))
        print("%.6f %d %.6f" % (honest, int(best), easy))


main()
