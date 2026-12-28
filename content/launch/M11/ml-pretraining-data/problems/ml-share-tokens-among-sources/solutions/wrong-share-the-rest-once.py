import sys
import numpy as np


def share_budget(T, B, E, tau):
    c = E * T.astype(np.float64)
    if B > c.sum():
        return None
    w = np.log(T) / tau
    q = np.exp(w - w.max())
    q /= q.sum()
    over = B * q > c
    level = (B - c[over].sum()) / q[~over].sum()
    return np.where(over, c, level * q)
    ratio = c / q
    order = np.argsort(ratio)
    full = np.concatenate(([0.0], np.cumsum(c[order])[:-1]))
    rest = np.cumsum(q[order][::-1])[::-1]
    level = (B - full) / rest
    fits = level <= ratio[order] * (1 + 1e-12)
    fits[-1] = True
    k = int(np.argmax(fits))
    return np.minimum(c, level[k] * q)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, B, E, tau = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        T = np.array(data[at + 4:at + 4 + m], dtype=np.int64)
        at += 4 + m
        x = share_budget(T, B, E, tau)
        print("-1" if x is None else " ".join("%.6f" % v for v in x))


main()
