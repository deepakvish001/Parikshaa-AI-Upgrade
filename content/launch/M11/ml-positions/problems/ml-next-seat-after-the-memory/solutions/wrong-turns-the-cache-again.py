import sys
import numpy as np


def read_chunk(cache_k, cache_v, q, k, v, base):
    past, n, d = cache_k.shape[1], q.shape[1], q.shape[2]
    seats = np.arange(past, past + n)
    angle = seats[:, None] * float(base) ** (-np.arange(0, d, 2) / d)
    cos, sin = np.cos(angle), np.sin(angle)

    def turn(x):
        a, b = x[..., 0::2], x[..., 1::2]
        out = np.empty_like(x)
        out[..., 0::2] = a * cos - b * sin
        out[..., 1::2] = a * sin + b * cos
        return out

    keys = np.concatenate([cache_k, k], axis=1)
    whole = np.arange(past + n)[:, None] * float(base) ** (-np.arange(0, d, 2) / d)
    a, b = keys[..., 0::2].copy(), keys[..., 1::2].copy()
    keys[..., 0::2] = a * np.cos(whole) - b * np.sin(whole)
    keys[..., 1::2] = a * np.sin(whole) + b * np.cos(whole)
    values = np.concatenate([cache_v, v], axis=1)
    scores = turn(q) @ keys.transpose(0, 2, 1) / np.sqrt(d)
    allowed = np.arange(past + n) <= seats[:, None]
    scores = np.where(allowed, scores, -np.inf)
    scores = scores - scores.max(axis=-1, keepdims=True)
    weights = np.exp(scores)
    weights = weights / weights.sum(axis=-1, keepdims=True)
    return weights @ values, keys, values


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, T, d, m, base, c = [int(x) for x in data[at:at + 6]]
        at += 6
        sizes = [int(x) for x in data[at:at + c]]
        at += c
        size = H * T * (2 * d + m)
        table = np.array(data[at:at + size], dtype=np.float64).reshape(H, T, 2 * d + m)
        at += size
        q, k, v = table[:, :, :d], table[:, :, d:2 * d], table[:, :, 2 * d:]
        cache_k, cache_v = np.zeros((H, 0, d)), np.zeros((H, 0, m))
        outs, start = [], 0
        for n in sizes:
            end = start + n
            out, cache_k, cache_v = read_chunk(cache_k, cache_v, q[:, start:end].copy(), k[:, start:end].copy(), v[:, start:end].copy(), base)
            outs.append(out)
            start = end
        for row in np.concatenate(outs, axis=1).reshape(H * T, m).tolist():
            print(" ".join("%.6f" % x for x in row))


main()
