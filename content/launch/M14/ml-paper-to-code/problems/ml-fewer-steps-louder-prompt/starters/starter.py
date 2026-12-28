import sys
import numpy as np


def network(x, a, bank, keep):
    """The noise guess of an exact small network. x: (B, D), bank: (N, D), keep: (B, N) of True and False."""
    far = ((x[:, None, :] - np.sqrt(a) * bank[None]) ** 2).sum(axis=2) / (2 * (1 - a))
    far = np.where(keep, far, np.inf)
    weight = np.exp(far.min(axis=1, keepdims=True) - far)
    mean = weight @ bank / weight.sum(axis=1, keepdims=True)
    return (x - np.sqrt(a) * mean) / np.sqrt(1 - a)


def threshold(x0, q):
    pass


def step(x, eps, a, a_next, eta, z, q):
    pass


def generate(x, levels, bank, kinds, want, w, eta, q, noise):
    pass


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        head = rows[at].split()
        B, D, N, S = [int(v) for v in head[:4]]
        w, eta, q = [float(v) for v in head[4:]]
        levels = np.array(rows[at + 1].split(), dtype=np.float64)
        want = np.array(rows[at + 2].split(), dtype=np.int64)
        at += 3
        table = np.array([row.split() for row in rows[at:at + N]], dtype=np.float64)
        kinds, bank = table[:, 0].astype(np.int64), table[:, 1:]
        at += N
        table = np.array([row.split() for row in rows[at:at + S * B]], dtype=np.float64).reshape(S, B, D)
        at += S * B
        taus, images = generate(table[0], levels, bank, kinds, want, w, eta, q, table[1:])
        for row in list(taus) + list(images):
            print(" ".join("%.8f" % v for v in row))


main()
