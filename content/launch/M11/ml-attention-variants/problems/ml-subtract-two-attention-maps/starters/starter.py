import sys
import numpy as np


def difference_attention(Q, K, V, L, lam0):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(*shape):
        nonlocal at
        size = int(np.prod(shape))
        out = np.array(data[at:at + size], dtype=np.float64).reshape(shape)
        at += size
        return out

    for _ in range(int(data[0])):
        n, H, d, e = (int(x) for x in data[at:at + 4])
        lam0 = float(data[at + 4])
        at += 5
        L, Q, K, V = table(H, 4, d), table(n, 2 * H * d), table(n, 2 * H * d), table(n, H * e)
        out = difference_attention(Q, K, V, L, lam0)
        print("\n".join(" ".join("%.6f" % x for x in row) for row in out))


main()
