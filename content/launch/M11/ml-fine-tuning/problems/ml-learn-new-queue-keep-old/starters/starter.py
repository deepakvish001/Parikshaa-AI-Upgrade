import sys
import numpy as np


def learn_and_keep(w0, X_old, y_old, X_new, y_new, strengths, room):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1

    def take(rows, columns):
        nonlocal at
        at += rows * columns
        return data[at - rows * columns:at].reshape(rows, columns)

    for _ in range(int(data[0])):
        d, m, n, s, room = take(1, 5)[0]
        d, m, n, s = int(d), int(m), int(n), int(s)
        w0 = take(1, d)[0]
        old = take(m, d + 1)
        new = take(n, d + 1)
        strengths = take(1, s)[0]
        a, b, pick, w = learn_and_keep(w0, old[:, :d], old[:, d], new[:, :d], new[:, d], strengths, float(room))
        print(" ".join("%.9f" % v for v in a))
        print(" ".join("%.9f" % v for v in b))
        print(int(pick), " ".join("%.9f" % v for v in w))


main()
