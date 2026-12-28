import math
import sys
import numpy as np


def memory_reach(X, h0, W, U, b, floor):
    X, h0, W, U, b = (a.tolist() for a in (X, h0, W, U, b))
    k = len(b)
    states = [h0]
    for x in X:
        old = states[-1]
        states.append([math.tanh(b[j] + sum(x[d] * W[d][j] for d in range(len(x))) + sum(old[g] * U[g][j] for g in range(k))) for j in range(k)])
    P = [[float(i == j) for j in range(k)] for i in range(k)]
    sizes = [math.sqrt(k)]
    for h in reversed(states[1:]):
        slopes = [1 - v * v for v in h]
        P = [[sum(row[j] * slopes[j] * U[g][j] for j in range(k)) for g in range(k)] for row in P]
        sizes.append(math.sqrt(sum(v * v for row in P for v in row)))
    for lag, size in enumerate(sizes):
        if size < floor:
            return sizes, lag
    return sizes, -1


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        part = np.array(data[at:at + size], dtype=np.float64).reshape(shape)
        at += size
        return part

    for _ in range(int(data[0])):
        T, d, k, floor = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        X, h0, W, U, b = take(T, d), take(k), take(d, k), take(k, k), take(k)
        sizes, lag = memory_reach(X, h0, W, U, b, floor)
        print(int(lag))
        print(" ".join("%.6e" % v for v in np.asarray(sizes).reshape(T + 1)))


main()
