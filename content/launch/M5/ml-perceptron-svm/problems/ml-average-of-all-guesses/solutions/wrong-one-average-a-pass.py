import sys
import numpy as np


def average_rule(X, y, passes):
    n, d = X.shape
    w, b = np.zeros(d), 0.0
    missed_w, missed_b = np.zeros(d), 0.0
    step = 0
    for _ in range(passes):
        for i in range(n):
            if y[i] * (X[i] @ w + b) <= 0:
                w += y[i] * X[i]
                b += y[i]
                missed_w += step * y[i] * X[i]
                missed_b += step * y[i]
            step += 1
    w, b, sum_w, sum_b = np.zeros(d), 0.0, np.zeros(d), 0.0
    for _ in range(passes):
        for i in range(n):
            if y[i] * (X[i] @ w + b) <= 0:
                w += y[i] * X[i]
                b += y[i]
        sum_w += w
        sum_b += b
    return sum_w / passes, sum_b / passes


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, d, passes = (int(v) for v in data[at:at + 3])
        at += 3
        table = data[at:at + n * (d + 1)].reshape(n, d + 1)
        at += n * (d + 1)
        w, b = average_rule(table[:, :d].copy(), table[:, d].copy(), passes)
        print(" ".join("%.9f" % (v + 0.0) for v in [b, *w]))


main()
