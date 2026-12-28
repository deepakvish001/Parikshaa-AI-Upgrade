import sys
import numpy as np


def fading_rates(grads, start, lr, keep, eps, calm, share):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, d = int(data[at]), int(data[at + 1])
        lr, keep, eps = float(data[at + 2]), float(data[at + 3]), float(data[at + 4])
        calm, share = int(data[at + 5]), float(data[at + 6])
        at += 7
        start = np.array(data[at:at + d], dtype=np.float64)
        at += d
        grads = np.array(data[at:at + T * d], dtype=np.float64).reshape(T, d)
        at += T * d
        w, back = fading_rates(grads, start, lr, keep, eps, calm, share)
        print(" ".join("%.8f" % x for x in w))
        print(" ".join("%d" % x for x in back))


main()
