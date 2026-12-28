import sys
import numpy as np


def read_run(norms):
    L = norms.shape[1]
    alive = norms > 0
    many = alive.sum(axis=1)
    x = np.arange(1, L + 1, dtype=np.float64)
    y = np.log10(norms + 1e-12)
    many, alive_was = np.where(many < 2, many, L), alive
    alive = np.ones_like(alive)
    safe = np.maximum(many, 1)
    dx = (x - ((alive * x).sum(axis=1) / safe)[:, None]) * alive
    dy = (y - (y.sum(axis=1) / safe)[:, None]) * alive
    below = (dx * dx).sum(axis=1)
    g = np.where(many < 2, 0.0, -(dx * dy).sum(axis=1) / np.where(many < 2, 1.0, below))
    alive = alive_was
    before = np.logical_or.accumulate(alive, axis=1)
    hole = ~alive & before
    layer = np.where(hole.any(axis=1), hole.argmax(axis=1) + 1, 0)
    total = g * (L - 1)
    verdict = np.select(
        [many < 2, layer > 0, ~alive[:, 0] | (total <= -3), total >= 3],
        ["silent", "dead", "vanishing", "exploding"], "healthy")
    layer = np.where(verdict == "dead", layer, 0)
    return g, verdict, layer


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        runs, L = int(data[at]), int(data[at + 1])
        at += 2
        norms = np.array(data[at:at + runs * L], dtype=np.float64).reshape(runs, L)
        at += runs * L
        for g, word, layer in zip(*read_run(norms)):
            print("%.8f %s %d" % (g + 0.0, word, layer))


main()
