import sys
import numpy as np


def totals_attention(Q, K, V, heard):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return out

    for _ in range(int(data[0])):
        n, d, m = (int(x) for x in data[at:at + 3])
        at += 3
        Q, K, V = table(n, d), table(n, d), table(n, m)
        heard = np.array(data[at:at + n], dtype=np.int64)
        at += n
        out = totals_attention(Q, K, V, heard)
        print("\n".join(" ".join("%.6f" % x for x in row) for row in out))


main()
