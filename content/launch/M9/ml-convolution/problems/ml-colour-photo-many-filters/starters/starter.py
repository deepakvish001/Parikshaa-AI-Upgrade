import sys
import numpy as np


def filter_photos(photos, kernels, bias, stride, pad):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return data[at - size:at].reshape(shape)

    for _ in range(int(data[0])):
        N, C, H, W, O, kh, kw, stride, pad = (int(v) for v in take(9))
        photos, kernels, bias = take(N, C, H, W), take(O, C, kh, kw), take(O)
        out = filter_photos(photos, kernels, bias, stride, pad)
        print(*out.shape)
        for row in out.reshape(-1, out.shape[-1]).tolist():
            print(" ".join("%.4f" % v for v in row))


main()
