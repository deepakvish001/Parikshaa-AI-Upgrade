import sys
import numpy as np


def one_answer(q, K, V):
    scores = K @ q
    raised = np.exp(scores - scores.max())
    weights = raised / raised.sum()
    return weights, V[int(np.argmax(scores))]


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return out

    for _ in range(int(data[0])):
        n, d, m = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        q = table(1, d)[0]
        K = table(n, d)
        V = table(n, m)
        weights, mix = one_answer(q, K, V)
        print(" ".join("%.6f" % x for x in weights))
        print(" ".join("%.6f" % x for x in mix))


main()
