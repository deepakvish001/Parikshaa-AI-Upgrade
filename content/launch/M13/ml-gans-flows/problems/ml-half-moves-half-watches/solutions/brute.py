import sys
import math


def knobs(h, k, j, layer, cap):
    S, u, T, v = layer
    a, b = u[j], v[j]
    for i in range(len(h)):
        if (i + k) % 2 == 0:
            a += h[i] * S[i][j]
            b += h[i] * T[i][j]
    return cap * math.tanh(a), b


def forward(row, layers, cap):
    h, total = list(row), 0.0
    for k in range(len(layers)):
        out = list(h)
        for j in range(len(h)):
            if (j + k) % 2 == 1:
                s, shift = knobs(h, k, j, layers[k], cap)
                out[j] = h[j] * math.exp(s) + shift
                total += s
        h = out
    return h, total


def backward(row, layers, cap):
    h = list(row)
    for k in range(len(layers) - 1, -1, -1):
        out = list(h)
        for j in range(len(h)):
            if (j + k) % 2 == 1:
                s, shift = knobs(h, k, j, layers[k], cap)
                out[j] = (h[j] - shift) / math.exp(s)
        h = out
    return h


def main():
    data = iter(sys.stdin.read().split())

    def row(d):
        return [float(next(data)) for _ in range(d)]

    for _ in range(int(next(data))):
        n, m, d, L = (int(next(data)) for _ in range(4))
        cap = float(next(data))
        layers = []
        for _ in range(L):
            S = [row(d) for _ in range(d)]
            u = row(d)
            T = [row(d) for _ in range(d)]
            layers.append((S, u, T, row(d)))
        for _ in range(n):
            z, total = forward(row(d), layers, cap)
            print(" ".join("%.6f" % x for x in z + [total]))
        for _ in range(m):
            print(" ".join("%.6f" % x for x in backward(row(d), layers, cap)))


main()
