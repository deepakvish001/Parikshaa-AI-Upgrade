import sys
import numpy as np


def stencil_gradients(x, w, g, s, p):
    N, C, H, W = x.shape
    O, _, kh, kw = w.shape
    ho, wo = g.shape[2:]
    x, kernel, blame = x.tolist(), w.tolist(), g.tolist()
    dw = [[[[0.0] * kw for _ in range(kh)] for _ in range(C)] for _ in range(O)]
    dx = [[[[0.0] * W for _ in range(H)] for _ in range(C)] for _ in range(N)]
    for n in range(N):
        for o in range(O):
            for i in range(ho):
                for j in range(wo):
                    v = blame[n][o][i][j]
                    for c in range(C):
                        for a in range(kh):
                            r = i * s + a - p
                            if not 0 <= r < H:
                                continue
                            for b in range(kw):
                                q = j * s + b - p
                                if 0 <= q < W:
                                    dw[o][c][a][b] += v * x[n][c][r][q]
                                    dx[n][c][r][q] += v * kernel[o][c][a][b]
    return np.array(dw), g.sum(axis=(0, 2, 3)), np.array(dx)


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
