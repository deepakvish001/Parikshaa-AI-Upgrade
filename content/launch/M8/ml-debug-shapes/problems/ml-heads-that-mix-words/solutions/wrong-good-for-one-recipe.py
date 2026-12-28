import sys
import numpy as np


def head_tables(x, heads):
    m, n, d = x.shape
    r = d // heads
    parts = x.reshape(m * n, heads, r).transpose(1, 0, 2).reshape(m, heads, n, r)
    return parts @ parts.transpose(0, 1, 3, 2) / np.sqrt(r)


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        m, n, d, heads = (int(v) for v in data[at:at + 4])
        at += 4
        x = np.array(data[at:at + m * n * d], dtype=np.float64).reshape(m, n, d)
        at += m * n * d
        tables = head_tables(x, heads)
        for row in tables.reshape(-1, n).tolist():
            out.append(" ".join("%.8f" % v for v in row))
    print("\n".join(out))


main()
