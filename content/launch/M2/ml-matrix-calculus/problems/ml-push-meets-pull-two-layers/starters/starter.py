import sys
import numpy as np


def push_and_pull(W1, b, W2, X, V, U):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        at += rows * cols
        return np.array(data[at - rows * cols:at], dtype=np.float64).reshape(rows, cols)

    out = []
    for _ in range(int(data[0])):
        n, d, h, m = (int(v) for v in data[at:at + 4])
        at += 4
        W1, b, W2 = table(h, d), table(1, h)[0], table(m, h)
        X, V, U = table(n, d), table(n, d), table(n, m)
        push, pull = push_and_pull(W1, b, W2, X, V, U)
        for p, q in zip(push, pull):
            out.append(" ".join("%.9f" % v for v in p))
            out.append(" ".join("%.9f" % v for v in q))
    print("\n".join(out))


main()
