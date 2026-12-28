import sys
import numpy as np


def best_seats(S, cap):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, E, cap = (int(v) for v in data[at:at + 3])
        at += 3
        S = np.array(data[at:at + n * E], dtype=np.int64).reshape(n, E)
        at += n * E
        seat = best_seats(S, cap)
        print(" ".join(str(int(v)) for v in np.asarray(seat).reshape(n)))


main()
