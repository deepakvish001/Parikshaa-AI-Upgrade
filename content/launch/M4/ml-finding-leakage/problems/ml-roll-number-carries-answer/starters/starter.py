import sys
import numpy as np


def best_wheel(roll, wing, top):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, top = int(data[at]), int(data[at + 1])
        at += 2
        roll = np.array(data[at:at + n], dtype=np.int64)
        at += n
        wing = np.array(data[at:at + n], dtype=np.int64)
        at += n
        m, share, plain = best_wheel(roll, wing, top)
        print("%d %.6f %.6f" % (m, share, plain))


main()
