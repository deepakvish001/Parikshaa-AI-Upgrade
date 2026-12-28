import sys
import numpy as np


def six_chances(n, p, k):
    j = np.arange(n + 1)
    if p == 0 or p == 1:
        chance = (j == n * p).astype(np.float64)
    else:
        log_fact = np.concatenate(([0.0], np.cumsum(np.log(np.arange(1, n + 1)))))
        orders = log_fact[n] - log_fact - log_fact[::-1]
        chance = np.exp(orders + j * np.log(p) + (n - j) * np.log1p(-p))
    tail = np.cumsum(chance[::-1])[::-1]
    possible = k <= n
    place = np.minimum(k, n)
    return np.where(possible, chance[place], 0.0), np.where(possible, tail[place] - chance[place], 0.0)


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
