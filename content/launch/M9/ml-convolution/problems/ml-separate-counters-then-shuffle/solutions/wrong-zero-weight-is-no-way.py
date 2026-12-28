import sys
import numpy as np


def counters_and_shuffle(x, layers, pad):
    x = x.astype(np.float64)
    reach = np.eye(x.shape[1], dtype=np.int64)
    for w, b, g in layers:
        M, inside, kh, kw = w.shape
        each = M // g
        padded = np.pad(x, ((0, 0), (0, 0), (pad, pad), (pad, pad)))
        view = np.lib.stride_tricks.sliding_window_view(padded, (kh, kw), axis=(2, 3))
        parts, ways = [], []
        for a in range(g):
            mine = slice(a * inside, (a + 1) * inside)
            part = np.tensordot(view[:, mine], w[a * each:(a + 1) * each], axes=([1, 4, 5], [1, 2, 3]))
            parts.append(part.transpose(0, 3, 1, 2))
            used = (np.abs(w[a * each:(a + 1) * each]).sum(axis=(2, 3)) > 0).astype(np.int64)
            ways.append(np.minimum(used @ reach[mine], 1))
        x = np.concatenate(parts, axis=1) + b[:, None, None]
        reach = np.concatenate(ways)
        order = np.arange(M).reshape(g, each).T.ravel()
        x = x[:, order]
        reach = reach[order]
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
