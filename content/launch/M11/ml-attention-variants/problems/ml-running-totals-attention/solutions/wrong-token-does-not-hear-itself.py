import sys
import numpy as np


def totals_attention(Q, K, V, heard):
    def positive(x):
        return np.where(x > 0, x + 1.0, np.exp(np.minimum(x, 0.0)))

    fq = positive(Q)
    fk = positive(K) * heard[:, None]
    keys = np.cumsum(fk, axis=0)
    both = np.cumsum(fk[:, :, None] * V[:, None, :], axis=0)
    keys, both = keys - fk, both - fk[:, :, None] * V[:, None, :]
    heard = np.append(0, heard[:-1])
    below = np.einsum("td,td->t", fq, keys)
    above = np.einsum("td,tdm->tm", fq, both)
    empty = np.cumsum(heard) == 0
    below[empty] = 1.0
    return above / below[:, None]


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
