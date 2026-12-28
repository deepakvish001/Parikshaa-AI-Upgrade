import sys
import numpy as np


def two_rulers(x, b):
    big = float(np.abs(x).max())
    if big == 0:
        return 0.0, 0.0, "centred"
    scale = big / (2 ** (b - 1) - 1)
    centred = float(np.mean((x - scale * np.round(x / scale)) ** 2))
    lo = float(x.min())
    hi = float(x.max())
    if lo == hi:
        return centred, 0.0, "centred" if centred <= 1e-12 else "shifted"
    last = 2 ** b - 1
    scale = (hi - lo) / last
    zero = np.round(-lo / scale)
    code = np.clip(np.round(x / scale) + zero, 0, last)
    shifted = float(np.mean((x - (code - zero) * scale) ** 2))
    return centred, shifted, "centred" if centred <= shifted + 1e-12 else "shifted"


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, b = int(data[at]), int(data[at + 1])
        x = np.array(data[at + 2:at + 2 + n], dtype=np.float64)
        at += 2 + n
        print("%.9f %.9f %s" % two_rulers(x, b))


main()
