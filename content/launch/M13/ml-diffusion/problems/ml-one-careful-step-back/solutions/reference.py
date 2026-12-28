import sys
import numpy as np


def guess_noise(x, day, T, A, c):
    return x @ A + day / T * c


def walk_back(x, A, c, betas, noise):
    T = len(betas)
    share = np.concatenate(([1.0], np.cumprod(1 - betas)))
    wildest = np.empty(T)
    for day in range(T, 0, -1):
        b, now, before = betas[day - 1], share[day], share[day - 1]
        e = guess_noise(x, day, T, A, c)
        clean = (x - np.sqrt(1 - now) * e) / np.sqrt(now)
        wildest[day - 1] = np.abs(clean).max()
        clean = np.clip(clean, -1, 1)
        middle = (np.sqrt(before) * b * clean + np.sqrt(1 - b) * (1 - before) * x) / (1 - now)
        x = middle + np.sqrt(b) * noise[day - 1] if day > 1 else middle
    return x, wildest


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1

    def table(*shape):
        nonlocal at
        size = int(np.prod(shape))
        at += size
        return data[at - size:at].reshape(shape).copy()

    for _ in range(int(data[0])):
        N, D, T = table(3).astype(int).tolist()
        A, c, betas, x, noise = table(D, D), table(D), table(T), table(N, D), table(T, N, D)
        photos, wildest = walk_back(x, A, c, betas, noise)
        for row in photos:
            print(" ".join("%.6f" % v for v in row))
        print(" ".join("%.6f" % v for v in wildest))


main()
