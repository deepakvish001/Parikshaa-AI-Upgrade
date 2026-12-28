import sys
import numpy as np


def bead_sinks(pull, pad, weight):
    n = len(pad)
    mid = pull[:-1] + pull[1:] + pad
    w = weight.copy()
    for i in range(1, n):
        f = pull[i] / mid[i - 1]
        mid[i] = mid[i] - f * pull[i]
        w[i] = w[i] + f * w[i - 1]
    g, r = w / mid, pull[1:] / mid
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
