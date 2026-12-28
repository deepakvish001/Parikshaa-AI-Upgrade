import sys
import numpy as np


def fix_stairs(y, w, rise):
    lift = np.concatenate(([0.0], np.cumsum(rise)))
    mean, weight, size = [], [], []
    for z, u in zip((y - lift).tolist(), w.tolist()):
        k = 1
        while mean and mean[-1] >= z:
            v = weight.pop()
            z = (mean.pop() * v + z * u) / (v + u)
            u += v
            k += size.pop()
        mean.append(z)
        weight.append(u)
        size.append(k)
    x = np.maximum.accumulate(y - lift) + lift
    p = np.cumsum(w * (y - x))[:-1]
    return x, np.maximum(p, 0.0)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        w = np.array(data[at:at + n], dtype=np.float64)
        at += n
        rise = np.array(data[at:at + n - 1], dtype=np.float64)
        at += n - 1
        x, p = fix_stairs(y, w, rise)
        print(" ".join("%.9f" % z for z in x))
        print(" ".join("%.9f" % z for z in p) if n > 1 else "-")


main()
