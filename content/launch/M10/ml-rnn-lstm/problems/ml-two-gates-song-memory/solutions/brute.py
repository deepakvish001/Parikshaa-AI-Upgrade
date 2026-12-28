import sys
import math


def squash(a):
    if a >= 0:
        return 1 / (1 + math.exp(-min(a, 700)))
    e = math.exp(max(a, -700))
    return e / (1 + e)


def mix(word, state, W, U, b, j):
    return b[j] + sum(v * W[i][j] for i, v in enumerate(word)) + sum(v * U[i][j] for i, v in enumerate(state))


def one_line(words, h, W, U, b):
    k = len(h)
    opened = 0.0
    for word in words:
        z = [squash(mix(word, h, W[0], U[0], b[0], j)) for j in range(k)]
        r = [squash(mix(word, h, W[1], U[1], b[1], j)) for j in range(k)]
        kept = [r[j] * h[j] for j in range(k)]
        c = [math.tanh(mix(word, kept, W[2], U[2], b[2], j)) for j in range(k)]
        h = [h[j] + z[j] * (c[j] - h[j]) for j in range(k)]
        opened += sum(z)
    return h, opened / (len(words) * k)


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(rows, cols):
        nonlocal at
        part = [[float(v) for v in data[at + i * cols:at + (i + 1) * cols]] for i in range(rows)]
        at += rows * cols
        return part

    for _ in range(int(data[0])):
        n, T, d, k = (int(v) for v in data[at:at + 4])
        at += 4
        X = [take(T, d) for _ in range(n)]
        h0 = take(n, k)
        W = [take(d, k) for _ in range(3)]
        U = [take(k, k) for _ in range(3)]
        b = take(3, k)
        for words, start in zip(X, h0):
            h, opened = one_line(words, start, W, U, b)
            print(" ".join("%.6f" % v for v in h + [opened]))


main()
