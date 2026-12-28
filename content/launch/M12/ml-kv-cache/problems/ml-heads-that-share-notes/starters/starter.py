import sys
import numpy as np


def last_token_heads(X, Wq, Wk, Wv, H, G):
    return np.zeros((H, Wq.shape[1] // H)), 0


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        got = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return got

    for _ in range(int(data[0])):
        n, d, H, G, h = (int(x) for x in data[at:at + 5])
        at += 5
        Wq, Wk, Wv = table(d, H * h), table(d, G * h), table(d, G * h)
        out, kept = last_token_heads(table(n, d), Wq, Wk, Wv, H, G)
        print(kept)
        for row in np.asarray(out).tolist():
            print(" ".join("%.6f" % v for v in row))


main()
