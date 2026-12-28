import sys
import math


def one_diary(words, state, W, U, b):
    pages = []
    for word in words:
        fresh = []
        for j in range(len(b)):
            total = b[j]
            total += sum(word[i] * W[i][j] for i in range(len(word)))
            total += sum(state[i] * U[i][j] for i in range(len(state)))
            fresh.append(math.tanh(total))
        state = fresh
        pages.append(state)
    return pages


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
        h0, W, U, b = take(n, k), take(d, k), take(k, k), take(1, k)[0]
        for words, state in zip(X, h0):
            for row in one_diary(words, state, W, U, b):
                print(" ".join("%.6f" % v for v in row))


main()
