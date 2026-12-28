import sys
import numpy as np


def window_stats(x, a, b):
    mean = np.zeros(len(a))
    var = np.zeros(len(a))
    for i in range(len(a)):
        part = x[a[i]:b[i] + 1]
        mean[i] = part.mean()
        var[i] = part.var()
    return mean, var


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
