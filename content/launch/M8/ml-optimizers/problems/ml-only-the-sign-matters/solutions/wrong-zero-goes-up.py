import sys
import numpy as np


def sign_steps(grads, start, lr, mix, hold, decay):
    w = start.astype(np.float64)
    m = np.zeros(len(start), dtype=np.float64)
    for g in grads:
        turn = np.where(mix * m + (1 - mix) * g >= 0, 1.0, -1.0)
        w = w - lr * (turn + decay * w)
        m = hold * m + (1 - hold) * g
    return w, m


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, d = int(data[at]), int(data[at + 1])
        lr, mix, hold, decay = [float(x) for x in data[at + 2:at + 6]]
        at += 6
        start = np.array(data[at:at + d], dtype=np.float64)
        at += d
        grads = np.array(data[at:at + T * d], dtype=np.float64).reshape(T, d)
        at += T * d
        before = (grads.copy(), start.copy())
        w, m = sign_steps(grads, start, lr, mix, hold, decay)
        if not (np.array_equal(grads, before[0]) and np.array_equal(start, before[1])):
            print("input changed")
        else:
            print(" ".join("%.6f" % x for x in w))
            print(" ".join("%.6f" % x for x in m))


main()
