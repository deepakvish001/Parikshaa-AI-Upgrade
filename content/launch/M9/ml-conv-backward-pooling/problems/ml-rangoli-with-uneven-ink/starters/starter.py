import sys
import numpy as np


def ink_report(w, H, W, sh, sw):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        kh, kw, H, W, sh, sw = (int(v) for v in data[at:at + 6])
        at += 6
        w = data[at:at + kh * kw].reshape(kh, kw).copy()
        at += kh * kw
        low, high, spots, even = ink_report(w, H, W, sh, sw)
        print(int(low), int(high), int(spots), int(even))


main()
