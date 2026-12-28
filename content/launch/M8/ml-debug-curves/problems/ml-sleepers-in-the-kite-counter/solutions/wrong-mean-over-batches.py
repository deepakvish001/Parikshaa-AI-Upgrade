import sys
import numpy as np


def dead_shares(batches, layers):
    dead = [np.zeros(len(b)) for W, b in layers]
    for X in batches:
        h = X
        for i, (W, b) in enumerate(layers):
            h = np.maximum(0, h @ W + b)
            dead[i] += (h == 0).all(axis=0) / len(batches)
    return [d.mean() for d in dead]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, d, c = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        sizes = [int(v) for v in data[at:at + k]]
        at += k
        layers = []
        wide = d
        for q in sizes:
            block = np.array(data[at:at + (wide + 1) * q], dtype=np.float64).reshape(wide + 1, q)
            at += (wide + 1) * q
            layers.append((block[:-1], block[-1]))
            wide = q
        batches = []
        for _ in range(c):
            m = int(data[at])
            at += 1
            batches.append(np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d))
            at += m * d
        print(" ".join("%.8f" % v for v in dead_shares(batches, layers)))


main()
