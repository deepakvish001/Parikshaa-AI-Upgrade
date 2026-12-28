import sys
import numpy as np


def loss_and_push(S, y, how):
    n = len(S)
    rows = np.arange(n)
    low = S - S.max(axis=1, keepdims=True)
    power = np.exp(low)
    total = power.sum(axis=1, keepdims=True)
    losses = -np.log((power / total)[rows, y] + 1e-12)
    push = power / total
    push[rows, y] -= 1
    if how == "mean":
        return losses.mean(), push / n
    return losses.sum(), push


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, how = int(data[at]), int(data[at + 1]), data[at + 2]
        at += 3
        S = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        y = np.array(data[at:at + n], dtype=np.int64)
        at += n
        S_in, y_in = S.copy(), y.copy()
        loss, push = loss_and_push(S_in, y_in, how)
        if not (np.array_equal(S, S_in) and np.array_equal(y, y_in)):
            print("an input was changed")
            continue
        print("%.6f" % (loss + 0.0))
        for row in push:
            print(" ".join("%.6f" % (v + 0.0) for v in row))


main()
