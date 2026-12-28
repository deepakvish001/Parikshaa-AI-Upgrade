import sys
import numpy as np


def fix_stairs(y, w, rise):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        w = np.array(data[at:at + n], dtype=np.float64)
        at += n
        rise = np.array(data[at:at + n - 1], dtype=np.float64)
        at += n - 1
        x, p = fix_stairs(y, w, rise)
        print(" ".join("%.9f" % z for z in x))
        print(" ".join("%.9f" % z for z in p) if n > 1 else "-")


main()
