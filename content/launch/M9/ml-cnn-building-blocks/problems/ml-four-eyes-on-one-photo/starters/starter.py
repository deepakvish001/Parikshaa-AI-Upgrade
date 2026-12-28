import sys
import numpy as np


def look(x, K):
    """Slide the kernels K (O, C, k, k) over x (N, C, H, W); zeros outside, same size."""
    k, (N, _, H, W) = K.shape[2], x.shape
    p = k // 2
    wide = np.pad(x, ((0, 0), (0, 0), (p, p), (p, p)))
    out = np.zeros((N, K.shape[0], H, W))
    for i in range(k):
        for j in range(k):
            out += np.einsum("ncab,oc->noab", wide[:, :, i:i + H, j:j + W], K[:, :, i, j])
    return out


def four_eyes(x, K1, K3, K5, KP, g):
    pass


def show(m):
    for row in m.reshape(-1, m.shape[-1]).tolist():
        print(" ".join("%.0f" % (v + 0.0) for v in row))


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return data[at - size:at].reshape(shape).copy()

    for _ in range(int(data[0])):
        N, C, H, W, A, B, D, E = (int(v) for v in take(8))
        x = take(N, C, H, W)
        K1, K3, K5, KP = take(A, C, 1, 1), take(B, C, 3, 3), take(D, C, 5, 5), take(E, C, 1, 1)
        g = take(N, A + B + D + E, H, W)
        out, dx = four_eyes(x, K1, K3, K5, KP, g)
        show(out)
        show(dx)


main()
