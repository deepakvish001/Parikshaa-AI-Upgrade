import sys
import numpy as np


def mix_channels(designs, weights, bias):
    N, C, H, W = designs.shape
    O = weights.shape[0]
    pixels = designs.transpose(0, 2, 3, 1).reshape(-1, C)
    mixed = pixels @ weights.reshape(O, C).T + bias
    return mixed.reshape(N, H, W, O).transpose(0, 3, 1, 2)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return data[at - size:at].reshape(shape)

    for _ in range(int(data[0])):
        N, C, H, W, O = (int(v) for v in take(5))
        designs, weights, bias = take(N, C, H, W), take(O, C, 1, 1), take(O)
        out = mix_channels(designs, weights, bias)
        print(*out.shape)
        for row in out.reshape(-1, W).tolist():
            print(" ".join("%.4f" % v for v in row))


main()
