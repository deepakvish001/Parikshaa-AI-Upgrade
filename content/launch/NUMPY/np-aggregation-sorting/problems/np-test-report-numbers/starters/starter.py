import sys
import numpy as np


def report(marks, p):
    # TODO: return (mean, sd, cut, above)
    pass


def main():
    d = sys.stdin.read().split()
    i = 1
    for _ in range(int(d[0])):
        s, p = int(d[i]), int(d[i + 1])
        marks = np.array(d[i + 2:i + 2 + s], dtype=np.int64)
        i += 2 + s
        mean, sd, cut, above = report(marks, p)
        print("%.4f %.4f %.4f %d" % (mean, sd, cut, above))


main()
