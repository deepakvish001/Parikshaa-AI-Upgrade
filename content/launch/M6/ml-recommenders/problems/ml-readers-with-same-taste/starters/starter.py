import sys
import numpy as np


def closest_pair(ratings, axis):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        users, books, axis = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        ratings = np.array(data[at:at + users * books], dtype=np.int64).reshape(users, books)
        at += users * books
        S, i, j = closest_pair(ratings, axis)
        out.append("%d %d" % (i, j))
        for row in S:
            out.append(" ".join("%.8f" % v for v in row))
    print("\n".join(out))


main()
