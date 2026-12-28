import sys
import math


def memory_reach(X, h0, W, U, b, floor):
    k = len(b)
    states = [h0]
    for word in X:
        old = states[-1]
        states.append([math.tanh(b[j] + sum(v * W[i][j] for i, v in enumerate(word)) + sum(v * U[i][j] for i, v in enumerate(old))) for j in range(k)])
    T = len(X)
    sizes = []
    for lag in range(T + 1):
        total = 0.0
        for place in range(k):
            push = [1.0 if i == place else 0.0 for i in range(k)]
            for t in range(T - lag + 1, T + 1):
                push = [(1 - states[t][j] ** 2) * sum(push[i] * U[i][j] for i in range(k)) for j in range(k)]
            total += sum(v * v for v in push)
        sizes.append(math.sqrt(total))
    for lag, size in enumerate(sizes):
        if size < floor:
            return sizes, lag
    return sizes, -1


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(rows, cols):
        nonlocal at
        part = [[float(v) for v in data[at + i * cols:at + (i + 1) * cols]] for i in range(rows)]
        at += rows * cols
        return part

    for _ in range(int(data[0])):
        T, d, k, floor = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        X, h0, W, U, b = take(T, d), take(1, k)[0], take(d, k), take(k, k), take(1, k)[0]
        sizes, lag = memory_reach(X, h0, W, U, b, floor)
        print(lag)
        print(" ".join("%.6e" % v for v in sizes))


main()
