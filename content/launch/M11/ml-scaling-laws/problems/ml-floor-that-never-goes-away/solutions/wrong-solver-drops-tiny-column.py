import sys
import numpy as np


def find_the_floor(sizes, losses, weights, powers, big):
    small = sizes.min()
    u = (sizes / small) ** -powers[:, None]
    total = weights.sum()
    mean_y = (weights * losses).sum() / total
    mean_u = (u @ weights) / total
    du = u - mean_u[:, None]
    a = (du @ (weights * (losses - mean_y))) / ((du * du) @ weights)
    root = np.sqrt(weights)
    for r, b in enumerate(powers):
        table = np.stack([np.ones(len(sizes)), sizes ** -b], axis=1) * root[:, None]
        pair = np.linalg.lstsq(table, losses * root, rcond=None)[0]
        a[r] = pair[1] * small ** -b
    c = mean_y - a * mean_u
    edge = (u @ (weights * losses)) / ((u * u) @ weights)
    a = np.where(c < 0, edge, a)
    c = np.where(c < 0, 0.0, c)
    c = np.where(a <= 0, mean_y, c)
    a = np.where(a <= 0, 0.0, a)
    error = ((losses - c[:, None] - a[:, None] * u) ** 2) @ weights
    flat = (weights * (losses - mean_y) ** 2).sum()
    least = min(flat, error.min())
    if flat <= least + 1e-9:
        return 0.0, mean_y, mean_y, flat
    i = int(np.argmax(error <= least + 1e-9))
    return powers[i], c[i], c[i] + a[i] * (big / small) ** -powers[i], error[i]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q, big = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        sizes, losses, weights = np.array(data[at:at + 3 * n], dtype=np.float64).reshape(3, n)
        at += 3 * n
        powers = np.array(data[at:at + q], dtype=np.float64)
        at += q
        print("%.9f %.9f %.9f %.9f" % tuple(find_the_floor(sizes, losses, weights, powers, big)))


main()
