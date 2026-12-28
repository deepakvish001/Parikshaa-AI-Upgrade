import sys
import numpy as np


def unpack(flat, d, a, b):
    """The flat row as (A1, g1, s1, A2, g2, s2, v, c)."""
    ends = np.cumsum([d * a, a, a, a * b, b, b, b])
    A1, g1, s1, A2, g2, s2, v, c = np.split(flat, ends)
    return A1.reshape(d, a), g1, s1, A2.reshape(a, b), g2, s2, v, c[0]


def average_late_runs(run, skip, cycle, d, a, b, train, test):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        steps, skip, cycle, d, a, b, n, m = (int(v) for v in data[at:at + 8])
        at += 8
        size = d * a + 2 * a + a * b + 2 * b + b + 1
        run = np.array(data[at:at + steps * size], dtype=np.float64).reshape(steps, size)
        at += steps * size
        train = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        test = np.array(data[at:at + m * d], dtype=np.float64).reshape(m, d)
        at += m * d
        stats, guesses = average_late_runs(run, skip, cycle, d, a, b, train, test)
        for mean, var in stats:
            print(" ".join("%.8f" % v for v in mean))
            print(" ".join("%.8f" % v for v in var))
        print(" ".join("%.8f" % v for v in guesses))


main()
