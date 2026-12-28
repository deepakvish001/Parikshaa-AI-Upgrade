import sys
import numpy as np


def wide_stencils(x, w, pad):
    C, H, W = x.shape
    M, _, kh, kw = w.shape
    size = (H + 2 * pad, W + 2 * pad)
    padded = np.zeros((C,) + size)
    padded[:, pad:pad + H, pad:pad + W] = x
    photo = np.fft.rfft2(x.astype(np.float64))
    stencils = np.fft.rfft2(w.astype(np.float64), s=(H, W))
    waves = (photo[None] * np.conj(stencils)).sum(axis=1)
    out = np.fft.irfft2(waves, s=(H, W))
    down = (np.arange(size[0] - kh + 1) - pad) % H
    across = (np.arange(size[1] - kw + 1) - pad) % W
    return out[:, down[:, None], across]


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    lines = []

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return data[at - size:at].reshape(shape)

    for _ in range(int(data[0])):
        C, H, W, M, kh, kw, pad, q = (int(v) for v in take(8))
        x = take(C, H, W)
        w = take(M, C, kh, kw)
        asked = take(q, 3)
        out = wide_stencils(x, w, pad)
        lines.append("%d %d %d" % out.shape)
        for v in out[asked[:, 0], asked[:, 1], asked[:, 2]].tolist():
            lines.append("%.6f" % v)
    print("\n".join(lines))


main()
