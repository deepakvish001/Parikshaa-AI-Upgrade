import sys
import numpy as np


def conv(a, K):
    """The new channels of one layer: a is (C, H, W), K is (G, C, k, k)."""
    k, (_, H, W) = K.shape[2], a.shape
    p = k // 2
    wide = np.pad(a, ((0, 0), (p, p), (p, p)))
    out = np.zeros((K.shape[0], H, W))
    for i in range(k):
        for j in range(k):
            out += np.tensordot(K[:, :, i, j], wide[:, i:i + H, j:j + W], axes=1)
    return out


def conv_back(a, K, e):
    """e is the gradient of conv(a, K); returns the gradients of a and of K."""
    k, (C, H, W) = K.shape[2], a.shape
    p = k // 2
    wide = np.pad(a, ((0, 0), (p, p), (p, p)))
    da, dK = np.zeros(wide.shape), np.zeros(K.shape)
    for i in range(k):
        for j in range(k):
            da[:, i:i + H, j:j + W] += np.tensordot(K[:, :, i, j].T, e, axes=1)
            dK[:, :, i, j] = np.tensordot(e, wide[:, i:i + H, j:j + W], axes=([1, 2], [1, 2]))
    return da[:, p:p + H, p:p + W], dK


def dense_block(x, kernels, g):
    wall = x
    for K in kernels:
        wall = np.concatenate([np.maximum(wall, 0), conv(np.maximum(wall, 0), K)])
    blame = g.copy()
    changes = []
    for K in reversed(kernels):
        new, seen = K.shape[:2]
        read = np.maximum(wall[:seen], 0)
        da, dK = conv_back(read, K, blame[seen:seen + new])
        blame[:seen] += da * (wall[:seen] > 0)
        changes.append(dK)
    return wall, blame[:len(x)], changes[::-1]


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
        C, H, W, L = (int(v) for v in take(4))
        sizes = [(int(G), int(k)) for G, k in take(L, 2)]
        x = take(C, H, W)
        kernels, have = [], C
        for G, k in sizes:
            kernels.append(take(G, have, k, k))
            have += G
        g = take(have, H, W)
        wall, dx, changes = dense_block(x, kernels, g)
        show(wall)
        show(dx)
        for dK in changes:
            show(dK)


main()
