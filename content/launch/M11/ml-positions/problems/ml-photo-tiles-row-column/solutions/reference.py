import sys
import numpy as np


def album_attention(q, k, v, grids, base):
    d = q.shape[2]
    sizes = 1 + grids[:, 0] * grids[:, 1]
    photo = np.repeat(np.arange(len(grids)), sizes)
    inside = np.arange(len(photo)) - np.repeat(np.cumsum(sizes) - sizes, sizes)
    tile = np.maximum(inside - 1, 0)
    row, col = np.divmod(tile, grids[photo, 1])
    speed = float(base) ** (-4.0 * np.arange(d // 4) / d)
    angle = np.concatenate([row[:, None] * speed, col[:, None] * speed], axis=1)
    cos, sin = np.cos(angle), np.sin(angle)

    def turn(x):
        a, b = x[..., 0::2], x[..., 1::2]
        out = np.empty_like(x)
        out[..., 0::2] = a * cos - b * sin
        out[..., 1::2] = a * sin + b * cos
        return out

    scores = turn(q) @ turn(k).transpose(0, 2, 1) / np.sqrt(d)
    scores = np.where(photo[:, None] == photo[None, :], scores, -np.inf)
    weights = np.exp(scores - scores.max(axis=-1, keepdims=True))
    weights /= weights.sum(axis=-1, keepdims=True)
    return weights @ v


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, P, d, m, base = [int(x) for x in data[at:at + 5]]
        at += 5
        grids = np.array(data[at:at + 2 * P], dtype=np.int64).reshape(P, 2)
        at += 2 * P
        T = int((1 + grids[:, 0] * grids[:, 1]).sum())
        size = H * T * (2 * d + m)
        table = np.array(data[at:at + size], dtype=np.float64).reshape(H, T, 2 * d + m)
        at += size
        out = album_attention(table[:, :, :d].copy(), table[:, :, d:2 * d].copy(), table[:, :, 2 * d:].copy(), grids, base)
        for row in np.asarray(out).reshape(H * T, m).tolist():
            print(" ".join("%.6f" % x for x in row))


main()
