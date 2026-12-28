import sys
import numpy as np


def one_round(kind, p, y, F, leaf, L):
    d = y - F
    size = np.bincount(leaf, minlength=L)
    some = np.maximum(size, 1)
    block = d[np.lexsort((d, leaf))]
    start = np.cumsum(size) - size

    def add(v):
        return np.bincount(leaf, weights=v, minlength=L)

    def rank(k):
        out = np.zeros(L)
        out[size > 0] = block[(start + k)[size > 0]]
        return out

    if kind == "squared":
        return d, add(d) / some
    if kind == "pinball":
        pulls = np.where(d > 0, p / 100, np.where(d < 0, p / 100 - 1, 0.0))
        place = np.ceil(p * size / 100).astype(np.int64) - 1
        return pulls, rank(place)
    if kind == "logistic":
        q = 0.5 * (1 + np.tanh(F / 2))
        pulls = y - q
        low = size.astype(np.float64)
        flat = low < 1e-12
        return pulls, np.where(flat, 0.0, add(pulls) / np.where(flat, 1.0, low))
    middle = (rank((some - 1) // 2) + rank(some // 2)) / 2
    if kind == "absolute":
        return np.sign(d), middle
    rest = np.clip(d - middle[leaf], -p, p)
    return np.clip(d, -p, p), middle + add(rest) / some


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        kind, p, n, L = data[at], float(data[at + 1]), int(data[at + 2]), int(data[at + 3])
        at += 4
        y = np.array(data[at:at + n], dtype=np.float64)
        F = np.array(data[at + n:at + 2 * n], dtype=np.float64)
        leaf = np.array(data[at + 2 * n:at + 3 * n], dtype=np.int64)
        at += 3 * n
        pulls, steps = one_round(kind, p, y, F, leaf, L)
        print(" ".join("%.6f" % x for x in pulls))
        print(" ".join("%.6f" % x for x in steps))


main()
