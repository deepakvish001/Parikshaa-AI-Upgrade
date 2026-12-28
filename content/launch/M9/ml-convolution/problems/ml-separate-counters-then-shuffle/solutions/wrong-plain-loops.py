import sys
import numpy as np


def counters_and_shuffle(x, layers, pad):
    reach = np.eye(x.shape[1], dtype=np.int64)
    for w, b, g in layers:
        N, C, H, W = x.shape
        M, inside, kh, kw = w.shape
        each = M // g
        P = np.pad(x, ((0, 0), (0, 0), (pad, pad), (pad, pad))).tolist()
        K = w.tolist()
        oh, ow = H + 2 * pad - kh + 1, W + 2 * pad - kw + 1
        new = np.zeros((N, M, oh, ow))
        ways = np.zeros((M, reach.shape[1]), dtype=np.int64)
        for old in range(M):
            a, place = divmod(old, each)
            spot = place * g + a
            ways[spot] = reach[a * inside:(a + 1) * inside].max(axis=0)
            for n in range(N):
                for r in range(oh):
                    for s in range(ow):
                        total = b[old]
                        for c in range(inside):
                            table, kernel = P[n][a * inside + c], K[old][c]
                            for i in range(kh):
                                row, own = table[r + i], kernel[i]
                                for j in range(kw):
                                    total += own[j] * row[s + j]
                        new[n, spot, r, s] = total
        x, reach = new, ways
    return x, reach


def main():
    data = sys.stdin.read().split()
    at = 0

    def take(kind, *shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return np.array(data[at - size:at], dtype=kind).reshape(shape)

    lines = []
    for _ in range(int(take(np.int64, 1)[0])):
        N, C, H, W, L, pad = take(np.int64, 6).tolist()
        x = take(np.int64, N, C, H, W)
        layers = []
        for _ in range(L):
            M, g, kh, kw = take(np.int64, 4).tolist()
            w = take(np.float64, M, C // g, kh, kw)
            layers.append((w, take(np.float64, M), g))
            C = M
        out, reach = counters_and_shuffle(x, layers, pad)
        for row in out.reshape(-1, out.shape[-1]).tolist():
            lines.append(" ".join("%.6f" % v for v in row))
        for row in reach.tolist():
            lines.append(" ".join("%d" % v for v in row))
    print("\n".join(lines))


main()
