import sys
import numpy as np


def merge_tables(counts, means, variances):
    used = counts > 0
    n = counts[used].astype(np.float64)
    m, v = means[used], variances[used]
    weight = n / n.sum()
    mean = weight @ m
    gap = m - mean
    var = weight @ (v + gap * gap)
    plain = v.sum(axis=0) / len(counts)
    share = np.sum((n - 1) / n) / len(counts)
    return mean, var, plain, share


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        k, d = int(data[at]), int(data[at + 1])
        at += 2
        counts = np.array(data[at:at + k], dtype=np.int64)
        at += k
        means = np.array(data[at:at + k * d], dtype=np.float64).reshape(k, d)
        at += k * d
        variances = np.array(data[at:at + k * d], dtype=np.float64).reshape(k, d)
        at += k * d
        mean, var, plain, share = merge_tables(counts, means, variances)
        out.append("%.9f" % share)
        for j in range(d):
            out.append("%.9f %.9f %.9f" % (mean[j], var[j], plain[j]))
    print("\n".join(out))


main()
