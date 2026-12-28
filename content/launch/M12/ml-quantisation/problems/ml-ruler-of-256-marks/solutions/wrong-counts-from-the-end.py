import sys
import numpy as np


def ruler_codes(x):
    lo = min(float(x.min()), 0.0)
    hi = max(float(x.max()), 0.0)
    if lo == hi:
        scale, zero = 1.0, 0
    else:
        scale = (hi - lo) / 255
        zero = int(np.round(-lo / scale))
    codes = np.clip(np.round((x - lo) / scale), 0, 255).astype(np.int64)
    return scale, zero, codes, (codes - zero) * scale


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        x = np.array(data[at + 1:at + 1 + n], dtype=np.float64)
        at += 1 + n
        scale, zero, codes, back = ruler_codes(x)
        print("%.9f %d" % (scale, zero))
        print(" ".join("%d" % c for c in codes))
        print(" ".join("%.6f" % v for v in back))


main()
