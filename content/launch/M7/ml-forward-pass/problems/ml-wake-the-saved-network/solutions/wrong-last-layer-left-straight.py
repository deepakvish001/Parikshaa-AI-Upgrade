import sys
import numpy as np


def run_saved(flat, sizes, acts, has_bias, X):
    A = X
    at = 0
    for k, name in enumerate(acts[:-1] + ["linear"]):
        d_in, d_out = sizes[k], sizes[k + 1]
        W = flat[at:at + d_in * d_out].reshape(d_out, d_in).T
        at += d_in * d_out
        Z = A @ W
        if has_bias[k]:
            Z = Z + flat[at:at + d_out]
            at += d_out
        if name == "relu":
            A = np.maximum(Z, 0.0)
        elif name == "tanh":
            A = np.tanh(Z)
        elif name == "sigmoid":
            A = np.exp(-np.logaddexp(0.0, -Z))
        else:
            A = Z
    return A


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        sizes = [int(v) for v in data[at:at + m + 1]]
        at += m + 1
        acts = data[at:at + m]
        at += m
        has_bias = [int(v) for v in data[at:at + m]]
        at += m
        length = sum(sizes[k + 1] * (sizes[k] + has_bias[k]) for k in range(m))
        flat = np.array(data[at:at + length], dtype=np.float64)
        at += length
        X = np.array(data[at:at + n * sizes[0]], dtype=np.float64).reshape(n, sizes[0])
        at += n * sizes[0]
        for row in run_saved(flat, sizes, acts, has_bias, X):
            print(" ".join("%.6f" % v for v in row))


main()
