import sys
import numpy as np


def layer_by_columns(x, w, b, stride, pad):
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
        N, C, H, W, M, kh, kw, stride, pad, q = (int(v) for v in take(10))
        x = take(N, C, H, W)
        w = take(M, C, kh, kw)
        b = take(M)
        asked = take(q)
        cols, out, counts = layer_by_columns(x, w, b, stride, pad)
        lines.append("%d %d" % cols.shape)
        for j in asked:
            lines.append(" ".join("%d" % v for v in cols[:, j]))
        for row in out.reshape(-1, out.shape[-1]).tolist():
            lines.append(" ".join("%.2f" % v for v in row))
        for row in counts.tolist():
            lines.append(" ".join("%d" % v for v in row))
    print("\n".join(lines))


main()
