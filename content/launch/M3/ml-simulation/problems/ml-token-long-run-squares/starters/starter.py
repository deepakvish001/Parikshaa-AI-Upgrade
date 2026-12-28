import sys
import numpy as np


def long_run(counts, goal):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, goal = int(data[at]), int(data[at + 1])
        at += 2
        counts = data[at:at + n * n].reshape(n, n)
        at += n * n
        shares, steps, back = long_run(counts, goal)
        print(" ".join("%.9f" % x for x in shares))
        print(" ".join("%.9f" % x for x in steps))
        print("%.9f" % back)


main()
