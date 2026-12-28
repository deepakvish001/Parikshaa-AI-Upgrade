import sys
import numpy as np


def train_with_shrinking_steps(X, y, lam, batches):
    # TODO: return the last weights and their cost on all rows
    return np.zeros(X.shape[1]), 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, T, k = (int(v) for v in data[at:at + 4])
        lam = float(data[at + 4])
        at += 5
        table = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        batches = np.array(data[at:at + T * k], dtype=np.int64).reshape(T, k)
        at += T * k
        w, cost = train_with_shrinking_steps(table[:, :d].copy(), table[:, d].copy(), lam, batches)
        print(" ".join("%.9f" % (v + 0.0) for v in [cost, *w]))


main()
