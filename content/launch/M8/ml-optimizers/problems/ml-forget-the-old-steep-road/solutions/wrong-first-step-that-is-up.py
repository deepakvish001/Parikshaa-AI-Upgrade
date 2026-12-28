import sys
import numpy as np


def fading_rates(grads, start, lr, keep, eps, calm, share):
    T, d = grads.shape
    w = start.astype(np.float64)
    s = np.zeros(d, dtype=np.float64)
    goal = np.zeros(d, dtype=np.float64)
    low = np.full(d, T)
    found = np.zeros(d, dtype=bool)
    for t in range(1, T + 1):
        g = grads[t - 1]
        s = keep * s + (1 - keep) * g * g
        rate = lr / (np.sqrt(s) + eps)
        w = w - rate * g
        if t == calm:
            goal = share * rate
        if t > calm:
            low = np.where(~found & (rate >= goal), t - 1, low)
            found = found | (rate >= goal)
    return w, np.where(low == T, 0, low + 1)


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
        print(" ".join("%.6f" % x for x in w))
        print(" ".join("%d" % x for x in back))


main()
