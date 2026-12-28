import sys
import numpy as np


def filter_photos(photos, kernels, bias, stride, pad):
    N, C, H, W = photos.shape
    O, _, kh, kw = kernels.shape
    kernels = kernels.reshape(C, O, kh, kw).transpose(1, 0, 2, 3)
    P = np.zeros((N, C, H + 2 * pad, W + 2 * pad))
    P[:, :, pad:pad + H, pad:pad + W] = photos
    A = (H + 2 * pad - kh) // stride + 1
    B = (W + 2 * pad - kw) // stride + 1
    out = np.zeros((N, O, A, B)) + bias.reshape(1, O, 1, 1)
    for i in range(kh):
        for j in range(kw):
            seen = P[:, :, i::stride, j::stride][:, :, :A, :B]
            out += np.einsum("ncab,oc->noab", seen, kernels[:, :, i, j])
    return out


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
