import sys
import numpy as np


def pull_and_push(X, Y, perplexity):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, perplexity = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        Y = np.array(data[at:at + n * 2], dtype=np.float64).reshape(n, 2)
        at += n * 2
        kept = X.copy(), Y.copy()
        sigma, G, loss = pull_and_push(X, Y, perplexity)
        if not (np.array_equal(X, kept[0]) and np.array_equal(Y, kept[1])):
            print("input changed")
            continue
        print("%.6f" % loss)
        for s, (a, b) in zip(sigma, G):
            print("%.6f %.6f %.6f" % (s, a, b))


main()
