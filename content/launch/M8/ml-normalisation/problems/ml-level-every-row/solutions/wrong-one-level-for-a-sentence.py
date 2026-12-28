import sys
import numpy as np


def level_rows(x, gain, shift, eps):
    mean = x.mean(axis=(1, 2), keepdims=True)
    away = x - mean
    var = (away ** 2).mean(axis=(1, 2), keepdims=True)
    power = (x ** 2).mean(axis=(1, 2), keepdims=True)
    a = gain * away / np.sqrt(var + eps) + shift
    b = gain * x / np.sqrt(power + eps)
    return a, b


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        B, T, D = int(data[at]), int(data[at + 1]), int(data[at + 2])
        eps = float(data[at + 3])
        at += 4
        gain = np.array(data[at:at + D], dtype=np.float64)
        at += D
        shift = np.array(data[at:at + D], dtype=np.float64)
        at += D
        x = np.array(data[at:at + B * T * D], dtype=np.float64).reshape(B, T, D)
        at += B * T * D
        for part in level_rows(x, gain, shift, eps):
            for row in np.reshape(part, (B * T, D)):
                print(" ".join("%.7f" % v for v in row))


main()
