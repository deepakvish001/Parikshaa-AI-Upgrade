import sys
import numpy as np


def learn_order(P, Q, lessons, rate, reg, took):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, m, f, s = (int(x) for x in data[at:at + 4])
        rate, reg = float(data[at + 4]), float(data[at + 5])
        at += 6
        P = np.array(data[at:at + n * f], dtype=np.float64).reshape(n, f)
        at += n * f
        Q = np.array(data[at:at + m * f], dtype=np.float64).reshape(m, f)
        at += m * f
        lessons = np.array(data[at:at + 3 * s], dtype=np.int64).reshape(s, 3)
        at += 3 * s
        took = np.array(data[at:at + n * m], dtype=np.int64).reshape(n, m)
        at += n * m
        P, Q, loss, order = learn_order(P, Q, lessons, rate, reg, took)
        out.append("%.6f %.6f" % (loss, order))
        for row in np.vstack((P, Q)).tolist():
            out.append(" ".join("%.6f" % (x + 0.0) for x in row))
    print("\n".join(out))


main()
