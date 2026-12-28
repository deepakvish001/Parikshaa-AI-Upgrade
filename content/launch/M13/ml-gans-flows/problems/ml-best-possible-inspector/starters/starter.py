import sys
import numpy as np


def best_inspector(real, fake):
    pass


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
