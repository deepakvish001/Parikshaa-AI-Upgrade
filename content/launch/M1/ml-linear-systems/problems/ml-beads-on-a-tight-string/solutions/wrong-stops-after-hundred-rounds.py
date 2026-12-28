import sys
import numpy as np


def bead_sinks(pull, pad, weight):
    n = len(pad)
    full = np.zeros(n + 2)
    for _ in range(100):
        full[1:-1] = (weight + pull[:-1] * full[:-2] + pull[1:] * full[2:]) / (pull[:-1] + pull[1:] + pad)
    return full[1:-1]
    p, q, w = pull.tolist(), pad.tolist(), weight.tolist()
    g, r = [0.0] * n, [0.0] * n
    last_g = last_r = 0.0
    for i in range(n):
        d = p[i] + p[i + 1] + q[i] - p[i] * last_r
        last_g = (w[i] + p[i] * last_g) / d
        last_r = p[i + 1] / d
        g[i], r[i] = last_g, last_r
    h = np.zeros(n)
    after = 0.0
    for i in range(n - 1, -1, -1):
        after = g[i] + r[i] * after
        h[i] = after
    return h


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        pull = data[at:at + n + 1].copy()
        at += n + 1
        pad = data[at:at + n].copy()
        at += n
        weight = data[at:at + n].copy()
        at += n
        given = (pull, pad, weight)
        kept = [v.copy() for v in given]
        h = bead_sinks(*given)
        if not all(np.array_equal(u, v) for u, v in zip(given, kept)):
            print("the inputs were changed")
        print(" ".join("%.6f" % v for v in h))


main()
