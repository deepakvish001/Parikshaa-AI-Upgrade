import sys
import math

import numpy as np


def soft_layer(x, kind, multiple, weights):
    d = x.shape[1]
    if kind == "swiglu":
        h = 8 * d // 3
        h = (h + multiple - 1) // multiple * multiple
    else:
        h = 4 * d
    first = weights[:d * h].reshape(d, h)
    last = weights[-h * d:].reshape(h, d)
    z = x @ first
    if kind == "gelu":
        erf = np.array([math.erf(v) for v in (z / math.sqrt(2)).ravel().tolist()]).reshape(z.shape)
        mid = z / 2 * (1 + erf)
    elif kind == "gelu_tanh":
        mid = z / 2 * (1 + np.tanh(math.sqrt(2 / math.pi) * (z + 0.044715 * z ** 3)))
    else:
        with np.errstate(over="ignore"):
            gate = z * np.exp(z) / (1 + np.exp(z))
        mid = gate * (x @ weights[d * h:2 * d * h].reshape(d, h))
    return h, mid @ last


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, kind, multiple, size = data[at:at + 5]
        n, d, multiple, size = int(n), int(d), int(multiple), int(size)
        at += 5
        x = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        weights = np.array(data[at:at + size], dtype=np.float64)
        at += size
        h, y = soft_layer(x, kind, multiple, weights)
        print(int(h))
        for row in np.asarray(y):
            print(" ".join("%.6f" % v for v in row))


main()
