import sys
import numpy as np


def hidden_loss(tiles, noise, keep, enc, hole, dec):
    n = len(noise)
    order = np.argsort(noise, kind="stable")
    hidden = np.ones(n, dtype=np.int64)
    hidden[order[:keep]] = 0
    full = np.tile(hole, (n, 1))
    full[:keep] = enc
    full = full[order]
    total = full.copy()
    total[1:] += full[:-1]
    total[:-1] += full[1:]
    count = np.full(n, 3.0)
    count[0] -= 1
    count[-1] -= 1
    guess = (total / count[:, None]) @ dec
    mean = tiles.mean(axis=1, keepdims=True)
    var = tiles.var(axis=1, ddof=1, keepdims=True)
    target = (tiles - mean) / np.sqrt(var + 1e-6)
    per_tile = ((guess - target) ** 2).mean(axis=1)
    if keep == n:
        return hidden, 0.0
    return hidden, per_tile[hidden == 1].mean()


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, P, keep, d = [int(x) for x in data[at:at + 4]]
        at += 4
        parts = []
        for shape in ((N,), (N, P), (keep, d), (d,), (d, P)):
            size = int(np.prod(shape))
            parts.append(np.array(data[at:at + size], dtype=np.float64).reshape(shape))
            at += size
        noise, tiles, enc, hole, dec = parts
        hidden, loss = hidden_loss(tiles, noise, keep, enc, hole, dec)
        print(" ".join(str(int(x)) for x in hidden))
        print("%.6f" % loss)


main()
