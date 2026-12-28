import sys
import numpy as np


def join_helpers(base, helpers, tickets, keep, scale):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        count, d, keep, scale = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        tickets = np.array(data[at:at + count], dtype=np.int64)
        at += count
        base = np.array(data[at:at + d], dtype=np.int64)
        at += d
        helpers = np.array(data[at:at + count * d], dtype=np.int64).reshape(count, d)
        at += count * d
        joined, disputed = join_helpers(base, helpers, tickets, keep, scale)
        print(int(disputed))
        print(" ".join("%.9f" % x for x in joined))


main()
