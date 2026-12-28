import sys
import numpy as np


def six_chances(n, p, k):
    import math
    chance = np.array([math.comb(n, j) * p ** j * (1 - p) ** (n - j) for j in range(n + 1)])
    tail = np.cumsum(chance[::-1])[::-1]
    possible = k <= n
    place = np.minimum(k, n)
    return np.where(possible, chance[place], 0.0), np.where(possible, tail[place], 0.0)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, p, m = int(data[at]), float(data[at + 1]), int(data[at + 2])
        at += 3
        k = np.array(data[at:at + m], dtype=np.int64)
        at += m
        exact, at_least = six_chances(n, p, k)
        for e, a in zip(exact, at_least):
            print("%.6f %.6f" % (e, a))


main()
