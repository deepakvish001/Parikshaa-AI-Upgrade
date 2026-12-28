import sys
import numpy as np


def square_up(edges):
    return np.zeros((len(edges), 0)), []


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        edges = np.array(data[at:at + m * n], dtype=np.float64).reshape(m, n)
        at += m * n
        clean, kept = square_up(edges)
        print(" ".join(str(int(v)) for v in [len(kept)] + list(kept)))
        if len(kept):
            for row in np.asarray(clean).tolist():
                print(" ".join("%.6f" % v for v in row))


main()
