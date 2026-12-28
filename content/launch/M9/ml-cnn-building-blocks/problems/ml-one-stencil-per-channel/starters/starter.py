import sys
import numpy as np


def thin_layer(photos, stencils, mix, bias, stride, pad):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return data[at - size:at].reshape(shape).copy()

    for _ in range(int(data[0])):
        N, C, H, W, O, kh, kw, stride, pad = (int(v) for v in take(9))
        photos, stencils = take(N, C, H, W), take(C, 1, kh, kw)
        mix, bias = take(O, C), take(O)
        Y, share = thin_layer(photos, stencils, mix, bias, stride, pad)
        print(*Y.shape, "%.8f" % share)
        for row in Y.reshape(-1, Y.shape[-1]).tolist():
            print(" ".join("%.4f" % v for v in row))


main()
