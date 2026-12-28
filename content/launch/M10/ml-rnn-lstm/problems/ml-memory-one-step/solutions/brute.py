import sys
import math


def remember_step(x, h, W, U, b):
    new = []
    for word, old in zip(x, h):
        row = []
        for j in range(len(b)):
            total = b[j]
            for i in range(len(word)):
                total += word[i] * W[i][j]
            for i in range(len(old)):
                total += old[i] * U[i][j]
            row.append(math.tanh(total))
        new.append(row)
    return new


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(rows, cols):
        nonlocal at
        part = [[float(v) for v in data[at + i * cols:at + (i + 1) * cols]] for i in range(rows)]
        at += rows * cols
        return part

    for _ in range(int(data[0])):
        n, d, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        x, h, W, U, b = take(n, d), take(n, k), take(d, k), take(k, k), take(1, k)[0]
        for row in remember_step(x, h, W, U, b):
            print(" ".join("%.6f" % v for v in row))


main()
