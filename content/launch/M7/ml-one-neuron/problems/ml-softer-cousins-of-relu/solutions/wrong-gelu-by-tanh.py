import sys
import math
import numpy as np


def bend(name, z, a):
    left = np.exp(np.minimum(z, 0))
    s = 0.5 * (1 + np.tanh(z / 2))
    if name == "leaky":
        return np.where(z > 0, z, a * z), np.where(z > 0, 1.0, a)
    if name == "elu":
        return np.where(z > 0, z, a * (left - 1)), np.where(z > 0, 1.0, a * left)
    if name == "gelu":
        phi = 0.5 * (1 + np.array([math.erf(v) for v in z / math.sqrt(2)]))
        bell = np.exp(-z * z / 2) / math.sqrt(2 * math.pi)
        near = 0.5 * (1 + np.tanh(math.sqrt(2 / math.pi) * (z + 0.044715 * z ** 3)))
        return z * near, phi + z * bell
    if name == "silu":
        return z * s, s + z * s * (1 - s)
    return np.maximum(z, 0) + np.log1p(np.exp(-np.abs(z))), s


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        name, a, n = data[at], float(data[at + 1]), int(data[at + 2])
        at += 3
        z = np.array(data[at:at + n], dtype=np.float64)
        at += n
        values, slopes = bend(name, z, a)
        print(" ".join("%.6f" % v for v in values))
        print(" ".join("%.6f" % v for v in slopes))


main()
