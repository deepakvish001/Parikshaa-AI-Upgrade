import sys
import numpy as np


def nudge(X, y, w, b, lr):
    # return the new w, the new b and the loss before the step
    return w, b, 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, lr, b = int(data[at]), int(data[at + 1]), float(data[at + 2]), float(data[at + 3])
        at += 4
        w = np.array(data[at:at + d], dtype=np.float64)
        at += d
        rows = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        w, b, loss = nudge(rows[:, :d], rows[:, d], w, b, lr)
        print("%.6f %.6f" % (loss, b), " ".join("%.6f" % v for v in w))


main()
