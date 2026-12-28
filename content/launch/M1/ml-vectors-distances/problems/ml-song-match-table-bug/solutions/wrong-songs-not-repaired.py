import sys
import numpy as np


def match_table(x, y):
    x_len = np.sqrt((x * x).sum(axis=1, keepdims=True))
    y_len = np.sqrt((y * y).sum(axis=0, keepdims=True))
    x_len[x_len == 0] = 1.0
    y_len[y_len == 0] = 1.0
    x = x / x_len
    y = y / y_len
    return x @ y.T


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        m, k, d = (int(v) for v in data[at:at + 3])
        at += 3
        x = data[at:at + m * d].reshape(m, d).copy()
        at += m * d
        y = data[at:at + k * d].reshape(k, d).copy()
        at += k * d
        x_before, y_before = x.copy(), y.copy()
        table = match_table(x, y)
        out += [" ".join("%.6f" % table[i, j] for j in range(k)) for i in range(m)]
        kept = np.array_equal(x, x_before) and np.array_equal(y, y_before)
        out.append("1" if kept else "0")
    print("\n".join(out))


main()
