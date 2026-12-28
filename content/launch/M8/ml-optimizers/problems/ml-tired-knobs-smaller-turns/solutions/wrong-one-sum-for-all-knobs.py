import sys
import numpy as np


def tired_knobs(grads, start, lr, eps):
    w = start.astype(np.float64)
    s = np.zeros(len(start), dtype=np.float64)
    rate = np.zeros(len(start), dtype=np.float64)
    for g in grads:
        s = s + np.sum(g * g)
        rate = lr / (np.sqrt(s) + eps)
        w = w - rate * g
    return w, rate


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, d, lr, eps = int(data[at]), int(data[at + 1]), float(data[at + 2]), float(data[at + 3])
        at += 4
        start = np.array(data[at:at + d], dtype=np.float64)
        at += d
        grads = np.array(data[at:at + T * d], dtype=np.float64).reshape(T, d)
        at += T * d
        before = (grads.copy(), start.copy())
        w, rate = tired_knobs(grads, start, lr, eps)
        if not (np.array_equal(grads, before[0]) and np.array_equal(start, before[1])):
            print("input changed")
        else:
            print(" ".join("%.6f" % x for x in w))
            print(" ".join("%.6f" % x for x in rate))


main()
