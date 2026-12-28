import sys
import numpy as np


def keep_spins(coef, a, b, lid, u, v):
    x = a + (b - a) * u
    weight = (coef * x[:, None] ** np.arange(len(coef))).sum(axis=1)
    if (lid * v > lid).any():
        return None
    under = lid * v < weight
    rate = under.mean()
    return x[under], rate, lid * (b - a) * rate


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        a, b, lid = [float(x) for x in data[at + 2:at + 5]]
        at += 5
        coef = np.array(data[at:at + k], dtype=np.float64)
        at += k
        u = np.array(data[at:at + n], dtype=np.float64)
        at += n
        v = np.array(data[at:at + n], dtype=np.float64)
        at += n
        result = keep_spins(coef, a, b, lid, u, v)
        if result is None:
            print("bad lid")
        else:
            kept, rate, total = result
            print(" ".join(["%d %.9f %.9f" % (len(kept), rate, total)] + ["%.9f" % x for x in kept]))


main()
