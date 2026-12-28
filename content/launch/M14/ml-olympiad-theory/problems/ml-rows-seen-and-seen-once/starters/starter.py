import sys
import numpy as np


def rows_seen(c, w, m):
    return 0.0, 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        g, m = int(data[at]), int(data[at + 1])
        at += 2
        c = np.array(data[at:at + g], dtype=np.float64)
        w = np.array(data[at + g:at + 2 * g], dtype=np.float64)
        at += 2 * g
        seen, once = rows_seen(c, w, m)
        print("%.9e %.9e" % (seen, once))


main()
