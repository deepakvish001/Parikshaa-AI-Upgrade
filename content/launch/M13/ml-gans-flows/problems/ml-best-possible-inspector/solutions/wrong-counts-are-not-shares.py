import sys
import numpy as np


def best_inspector(real, fake):
    p = real / real.sum(axis=1, keepdims=True)
    q = fake / fake.sum(axis=1, keepdims=True)
    both = p + q
    d = np.divide(real, real + fake, out=np.full_like(p, 0.5), where=both > 0)
    against = np.divide(q, both, out=np.full_like(q, 0.5), where=both > 0)
    # a share of 0 gets log(1) = 0
    value = (p * np.log(np.where(p > 0, d, 1.0)) + q * np.log(np.where(q > 0, against, 1.0))).sum(axis=1)
    j = 0.5 * (value + np.log(4.0))
    return d, value, np.sqrt(np.maximum(j, 0.0))


def show(values):
    return " ".join("%.6f" % (round(float(v), 6) + 0.0) for v in values)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        w, k = int(data[at]), int(data[at + 1])
        at += 2
        real = data[at:at + w * k].reshape(w, k)
        at += w * k
        fake = data[at:at + w * k].reshape(w, k)
        at += w * k
        d, value, distance = best_inspector(real, fake)
        for i in range(w):
            print(show(d[i]))
            print(show([value[i], distance[i]]))


main()
