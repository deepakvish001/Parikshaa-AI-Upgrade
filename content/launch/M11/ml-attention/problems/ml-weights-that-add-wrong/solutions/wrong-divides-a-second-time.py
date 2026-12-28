import sys
import numpy as np


def listen_all(Q, K, V):
    scores = Q @ K.T
    scores = scores - scores.max(axis=0, keepdims=True)
    raised = np.exp(scores)
    W = raised / raised.sum(axis=0, keepdims=True)
    W = W / W.sum(axis=1, keepdims=True)
    return W, W @ V


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return out

    for _ in range(int(data[0])):
        m, n, d, p = [int(x) for x in data[at:at + 4]]
        at += 4
        Q = table(m, d)
        K = table(n, d)
        V = table(n, p)
        W, O = listen_all(Q, K, V)
        for row in list(W) + list(O):
            print(" ".join("%.6f" % x for x in row))


main()
