import sys
import numpy as np


def region_two_ways(fmap, boxes, stride, out_h, out_w, s):
    C, H, W = fmap.shape
    pooled = np.empty((len(boxes), C, out_h, out_w))
    aligned = np.empty_like(pooled)

    def bins(lo, hi, out):
        first = int(np.floor(lo))
        size = int(np.ceil(hi)) - first
        step = max(size // out, 1)
        return [(first + min(i * step, size - 1), first + min(i * step, size - 1) + step) for i in range(out)]

    def places(lo, hi, out, size):
        p = lo + (hi - lo) * (np.arange(out * s) + 0.5) / (out * s) - 0.5
        p = np.clip(p, 0, size - 1)
        low = np.floor(p).astype(int)
        return low, np.minimum(low + 1, size - 1), p - low

    for k, box in enumerate(boxes):
        x1, y1, x2, y2 = box / stride
        for i, (a, b) in enumerate(bins(y1, y2, out_h)):
            for j, (c, d) in enumerate(bins(x1, x2, out_w)):
                pooled[k, :, i, j] = fmap[:, a:b, c:d].max(axis=(1, 2))
        r0, r1, fy = places(y1, y2, out_h, H)
        c0, c1, fx = places(x1, x2, out_w, W)
        fy = fy[:, None]
        rows = fmap[:, r0] * (1 - fy) + fmap[:, r1] * fy
        points = rows[:, :, c0] * (1 - fx) + rows[:, :, c1] * fx
        aligned[k] = points.reshape(C, out_h, s, out_w, s).mean(axis=(2, 4))
    return pooled, aligned


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        c, h, w, r, stride, oh, ow, s = (int(v) for v in data[at:at + 8])
        at += 8
        fmap = np.array(data[at:at + c * h * w], dtype=np.float64).reshape(c, h, w)
        at += c * h * w
        boxes = np.array(data[at:at + 4 * r], dtype=np.float64).reshape(r, 4)
        at += 4 * r
        pooled, aligned = region_two_ways(fmap, boxes, stride, oh, ow, s)
        for k in range(r):
            for q in range(c):
                print(" ".join("%.8f" % v for v in pooled[k][q].ravel()))
                print(" ".join("%.8f" % v for v in aligned[k][q].ravel()))


main()
