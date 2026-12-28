import sys
import numpy as np


def writer_block(Y, notes, lens, heads, W):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        B, T, S, d, heads, m = (int(x) for x in data[at:at + 6])
        at += 6
        lens = np.array(data[at:at + B], dtype=np.int64)
        at += B

        def take(*shape):
            nonlocal at
            n = int(np.prod(shape))
            at += n
            return np.array(data[at - n:at], dtype=np.float64).reshape(shape)

        Y, notes = take(B, T, d), take(B, S, d)
        W = {name: take(d, d) for name in ("sq", "sk", "sv", "so", "cq", "ck", "cv", "co")}
        W["f1"], W["f2"] = take(d, m), take(m, d)
        for row in writer_block(Y, notes, lens, heads, W).reshape(B * T, d):
            print(" ".join("%.6f" % x for x in row))


main()
