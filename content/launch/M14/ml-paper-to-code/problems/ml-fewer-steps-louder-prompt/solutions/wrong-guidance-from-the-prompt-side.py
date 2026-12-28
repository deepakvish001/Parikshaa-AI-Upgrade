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
    tau = np.maximum(1.0, np.quantile(np.abs(x0), q, axis=1))
    return np.clip(x0, -tau[:, None], tau[:, None]) / tau[:, None], tau


def step(x, eps, a, a_next, eta, z, q):
    x0, tau = threshold((x - np.sqrt(1 - a) * eps) / np.sqrt(a), q)
    eps = (x - np.sqrt(a) * x0) / np.sqrt(1 - a)
    sigma = eta * np.sqrt((1 - a_next) / (1 - a)) * np.sqrt(1 - a / a_next)
    left = np.sqrt(max(0.0, 1 - a_next - sigma ** 2))
    return np.sqrt(a_next) * x0 + left * eps + sigma * z, tau


def generate(x, levels, bank, kinds, want, w, eta, q, noise):
    mine = kinds[None, :] == want[:, None]
    every = np.ones_like(mine)
    S = len(levels)
    taus = []
    for s in range(S):
        a = levels[s]
        free = network(x, a, bank, every)
        cond = network(x, a, bank, mine)
        eps = cond + w * (cond - free)
        last = s == S - 1
        x, tau = step(x, eps, a, 1.0 if last else levels[s + 1], eta, np.zeros_like(x) if last else noise[s], q)
        taus.append(tau)
    return np.array(taus), x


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
