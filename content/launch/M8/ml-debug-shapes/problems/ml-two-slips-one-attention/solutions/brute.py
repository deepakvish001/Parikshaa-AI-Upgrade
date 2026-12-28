import sys
import math


def times(a, b):
    return [[sum(p * b[k][j] for k, p in enumerate(row)) for j in range(len(b[0]))] for row in a]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        t, dim, heads = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        parts = []
        for count in (t, dim, dim, dim, dim):
            m = []
            for _ in range(count):
                m.append([float(v) for v in data[at:at + dim]])
                at += dim
            parts.append(m)
        x, wq, wk, wv, wo = parts
        q, k, v = times(x, wq), times(x, wk), times(x, wv)
        d = dim // heads
        joined = []
        for i in range(t):
            row = []
            for h in range(heads):
                cols = range(h * d, h * d + d)
                s = [sum(q[i][c] * k[j][c] for c in cols) / math.sqrt(d) for j in range(i + 1)]
                top = max(s)
                power = [math.exp(a - top) for a in s]
                total = sum(power)
                for c in cols:
                    row.append(sum(p * v[j][c] for j, p in enumerate(power)) / total)
            joined.append(row)
        for row in times(joined, wo):
            print(" ".join("%.6f" % a for a in row))


main()
