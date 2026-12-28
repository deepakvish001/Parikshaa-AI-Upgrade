import sys
import numpy as np


def learn_two_birds(longs, totals, a, b, q, rounds):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, rounds = int(data[at]), int(data[at + 1])
        a, b, q = [float(v) for v in data[at + 2:at + 5]]
        at += 5
        longs = np.array(data[at:at + n], dtype=np.int64)
        at += n
        totals = np.array(data[at:at + n], dtype=np.int64)
        at += n
        a, b, q = learn_two_birds(longs, totals, a, b, q, rounds)
        print("%.6f %.6f %.6f" % (a, b, q))


main()
