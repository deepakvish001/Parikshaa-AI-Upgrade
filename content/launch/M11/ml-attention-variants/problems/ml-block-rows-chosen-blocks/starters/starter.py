import sys
import numpy as np


def chosen_block_attention(Q, K, V, b, g, pairs):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols, kind=np.float64):
        nonlocal at
        out = np.array(data[at:at + rows * cols], dtype=kind).reshape(rows, cols)
        at += rows * cols
        return out

    for _ in range(int(data[0])):
        n, d, m, b, g, p = (int(x) for x in data[at:at + 6])
        at += 6
        Q, K, V = table(n, d), table(n, d), table(n, m)
        out = chosen_block_attention(Q, K, V, b, g, table(p, 2, np.int64))
        print("\n".join(" ".join("%.6f" % x for x in row) for row in out))


main()
