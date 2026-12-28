import sys
import numpy as np


def stencil_gradients(x, w, g, s, p):
    N, C, H, W = x.shape
    O, _, kh, kw = w.shape
    ho, wo = g.shape[2:]
    wide = np.pad(x, ((0, 0), (0, 0), (p, p), (p, p)))
    back = np.zeros(wide.shape)
    dw = np.zeros(w.shape)
    for a in range(kh):
        for b in range(kw):
            rows = slice(a, a + s * (ho - 1) + 1, s)
            cols = slice(b, b + s * (wo - 1) + 1, s)
            dw[:, :, a, b] = np.tensordot(g, wide[:, :, rows, cols], axes=([0, 2, 3], [0, 2, 3]))
            share = np.tensordot(g, w[:, :, a, b], axes=(1, 0))
            back[:, :, rows, cols] += np.moveaxis(share, 3, 1)
    db = g.sum(axis=(0, 2, 3))
    down = back.shape[2] - (s * (ho - 1) + kh)
    right = back.shape[3] - (s * (wo - 1) + kw)
    back = np.roll(back, (down, right), axis=(2, 3))
    dx = back[:, :, p:p + H, p:p + W]
    return dw, db, dx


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
