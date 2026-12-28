import sys
import numpy as np


def fair_loss(T, shift, top, cap, kind, days, guess, truth):
    t = np.arange(T + 1)
    f = np.cos((t / T + shift) / (1 + shift) * np.pi / 2) ** 2
    beta = np.minimum(1 - f[1:] / f[:-1], top)
    share = np.cumprod(1 - beta)[np.minimum(days, T - 1)]
    snr = share / (1 - share)
    weight = np.minimum(snr, cap)
    if kind == 0:
        weight = weight / snr
    elif kind == 2:
        weight = weight * (1 - share)
    each = ((guess - truth) ** 2).mean(axis=1)
    return weight, (weight * each).mean()


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, shift, top, cap = int(data[at]), float(data[at + 1]), float(data[at + 2]), float(data[at + 3])
        kind, N, D = int(data[at + 4]), int(data[at + 5]), int(data[at + 6])
        at += 7
        days = np.array(data[at:at + N], dtype=np.int64)
        at += N
        both = np.array(data[at:at + 2 * N * D], dtype=np.float64).reshape(2, N, D)
        at += 2 * N * D
        weight, loss = fair_loss(T, shift, top, cap, kind, days, both[0], both[1])
        print(" ".join("%.9f" % v for v in weight.tolist()))
        print("%.9f" % loss)


main()
