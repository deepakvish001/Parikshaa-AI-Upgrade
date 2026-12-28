import sys
import numpy as np


def region_two_ways(fmap, boxes, stride, out_h, out_w, s):
    pass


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
