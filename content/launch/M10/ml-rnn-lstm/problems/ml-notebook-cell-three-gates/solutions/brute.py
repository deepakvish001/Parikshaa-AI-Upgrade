import sys
import math


def squash(a):
    if a >= 0:
        return 1 / (1 + math.exp(-min(a, 700)))
    e = math.exp(max(a, -700))
    return e / (1 + e)


def one_note(words, h, c, W, U, b):
    k = len(h)
    for word in words:
        def part(block, j):
            col = block * k + j
            return b[col] + sum(v * W[i][col] for i, v in enumerate(word)) + sum(v * U[i][col] for i, v in enumerate(h))

        new_c, new_h = [], []
        for j in range(k):
            keep, write, content, show = part(0, j), part(1, j), part(2, j), part(3, j)
            cell = squash(keep) * c[j] + squash(write) * math.tanh(content)
            new_c.append(cell)
            new_h.append(squash(show) * math.tanh(cell))
        h, c = new_h, new_c
    return h, c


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
        h0, c0, W, U, b = take(n, k), take(n, k), take(d, 4 * k), take(k, 4 * k), take(1, 4 * k)[0]
        for words, h, c in zip(X, h0, c0):
            h, c = one_note(words, h, c, W, U, b)
            print(" ".join("%.6f" % v for v in h + c))


main()
