import sys
import numpy as np


def stencil_gradients(x, w, g, s, p):
    pass


def show(m):
    for row in m.reshape(-1, m.shape[-1]):
        print(" ".join("%.3f" % v for v in row))


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        N, C, H, W, O, kh, kw, s, p = (int(v) for v in data[at:at + 9])
        at += 9
        ho, wo = (H + 2 * p - kh) // s + 1, (W + 2 * p - kw) // s + 1
        parts = []
        for shape in ((N, C, H, W), (O, C, kh, kw), (N, O, ho, wo)):
            size = shape[0] * shape[1] * shape[2] * shape[3]
            parts.append(data[at:at + size].reshape(shape).copy())
            at += size
        for result in stencil_gradients(*parts, s, p):
            show(result)


main()
