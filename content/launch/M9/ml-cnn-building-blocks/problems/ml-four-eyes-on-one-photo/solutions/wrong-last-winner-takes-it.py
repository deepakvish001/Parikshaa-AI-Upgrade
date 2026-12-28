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
    H, W = x.shape[2:]
    wide = np.pad(x, ((0, 0), (0, 0), (1, 1), (1, 1)), constant_values=-np.inf)
    shifts = [(i, j) for i in range(3) for j in range(3)]
    copies = np.stack([wide[:, :, i:i + H, j:j + W] for i, j in shifts])
    winner = 8 - copies[::-1].argmax(axis=0)
    strongest = copies.max(axis=0)
    raw = [look(x, K1), look(x, K3), look(x, K5), look(strongest, KP)]
    out = np.maximum(np.concatenate(raw, axis=1), 0)
    ends = np.cumsum([len(K1), len(K3), len(K5)])
    parts = np.split(g * (out > 0), ends, axis=1)
    back = [look(e, K.transpose(1, 0, 2, 3)[:, :, ::-1, ::-1]) for e, K in zip(parts, (K1, K3, K5, KP))]
    pool = np.zeros(wide.shape)
    for at, (i, j) in enumerate(shifts):
        pool[:, :, i:i + H, j:j + W] += back[3] * (winner == at)
    return out, back[0] + back[1] + back[2] + pool[:, :, 1:-1, 1:-1]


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
