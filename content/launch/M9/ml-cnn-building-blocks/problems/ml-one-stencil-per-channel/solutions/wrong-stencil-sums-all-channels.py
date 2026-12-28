import sys
import numpy as np


def thin_layer(photos, stencils, mix, bias, stride, pad):
    N, C, H, W = photos.shape
    kh, kw = stencils.shape[2:]
    P = np.pad(photos, ((0, 0), (0, 0), (pad, pad), (pad, pad)))
    A = (H + 2 * pad - kh) // stride + 1
    B = (W + 2 * pad - kw) // stride + 1
    D = np.zeros((N, C, A, B))
    for a in range(kh):
        for b in range(kw):
            seen = P[:, :, a::stride, b::stride][:, :, :A, :B]
            D += seen.sum(axis=1, keepdims=True) * stencils[:, 0, a, b].reshape(1, C, 1, 1)
    D = np.clip(D, 0, 6)
    Y = np.einsum("oc,ncab->noab", mix, D) + bias.reshape(1, -1, 1, 1)
    return Y, 1 / len(mix) + 1 / (kh * kw)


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
