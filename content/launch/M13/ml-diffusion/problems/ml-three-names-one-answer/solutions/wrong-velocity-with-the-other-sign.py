import sys
import numpy as np


def all_three(kind, given, x, share):
    kind, share = kind[:, None], share[:, None]
    a, b = np.sqrt(share), np.sqrt(1 - share)
    no_clean, no_noise = share < 1e-6, 1 - share < 1e-6
    # 1 under the fraction where the rule gives 0 anyway
    clean_of_noise = np.where(no_clean, 0.0, (x - b * given) / np.where(no_clean, 1.0, a))
    noise_of_clean = np.where(no_noise, 0.0, (x - a * given) / np.where(no_noise, 1.0, b))
    noise = np.choose(kind, [given, noise_of_clean, b * x + a * given])
    clean = np.choose(kind, [clean_of_noise, given, a * x + b * given])
    velocity = np.where(kind == 2, given, a * noise - b * clean)
    return noise, clean, velocity


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, D = int(data[at]), int(data[at + 1])
        at += 2
        block = np.array(data[at:at + N * (2 + 2 * D)], dtype=np.float64).reshape(N, 2 + 2 * D)
        at += N * (2 + 2 * D)
        kind = block[:, 0].astype(np.int64)
        given, x = block[:, 2:2 + D].copy(), block[:, 2 + D:].copy()
        for three in zip(*all_three(kind, given, x, block[:, 1].copy())):
            for row in three:
                print(" ".join("%.6f" % v for v in row))


main()
