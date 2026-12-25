import sys

import numpy as np


def best_line(hours, litres):
    # TODO: your code here
    return 0.0, 0.0, 0.0


def main():
    # read the input, call best_line, print
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        m = int(next(data))
        p = np.array([int(next(data)) for _ in range(2 * m)]).reshape(m, 2)
        print(" ".join("%.8f" % (round(float(v), 8) + 0.0) for v in best_line(p[:, 0], p[:, 1])))


main()
