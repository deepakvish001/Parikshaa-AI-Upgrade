import sys
import numpy as np


def wide_stencils(x, w, pad):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    lines = []

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return data[at - size:at].reshape(shape)

    for _ in range(int(data[0])):
        C, H, W, M, kh, kw, pad, q = (int(v) for v in take(8))
        x = take(C, H, W)
        w = take(M, C, kh, kw)
        asked = take(q, 3)
        out = wide_stencils(x, w, pad)
        lines.append("%d %d %d" % out.shape)
        for v in out[asked[:, 0], asked[:, 1], asked[:, 2]].tolist():
            lines.append("%.6f" % v)
    print("\n".join(lines))


main()
