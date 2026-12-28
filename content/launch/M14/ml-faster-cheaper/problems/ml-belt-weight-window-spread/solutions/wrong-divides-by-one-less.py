import sys
import numpy as np


def window_stats(x, a, b):
    base = x.mean()
    y = x - base
    s = np.concatenate(([0.0], np.cumsum(y)))
    s2 = np.concatenate(([0.0], np.cumsum(y * y)))
    k = b - a + 1
    mean = (s[b + 1] - s[a]) / k
    var = (s2[b + 1] - s2[a]) / k - mean * mean
    return mean + base, np.maximum(var, 0.0) * k / np.maximum(k - 1, 1)


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, q = int(data[at]), int(data[at + 1])
        at += 2
        x = np.array(data[at:at + n], dtype=np.float64)
        at += n
        a = np.array(data[at:at + q], dtype=np.int64)
        at += q
        b = np.array(data[at:at + q], dtype=np.int64)
        at += q
        mean, var = window_stats(x, a, b)
        for i in range(q):
            out.append("%.6f %.6f" % (mean[i], var[i]))
    print("\n".join(out))


main()
