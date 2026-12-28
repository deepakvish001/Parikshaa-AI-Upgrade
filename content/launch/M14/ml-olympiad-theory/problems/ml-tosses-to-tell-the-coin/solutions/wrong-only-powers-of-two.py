import sys
import numpy as np


def look(n, p, q, s):
    # best error after n tosses and the first count of heads that speaks for coin B
    low = max(0, int(n * p - 12 * np.sqrt(n * p * (1 - p))) - 60)
    high = min(n, int(n * q + 12 * np.sqrt(n * q * (1 - q))) + 60)
    j = np.arange(low, high + 1.0)
    ways = np.concatenate(([0.0], np.cumsum(np.log((n - j[:-1]) / (j[:-1] + 1)))))
    coins = []
    for heads in (p, q):
        w = ways + (j - low) * (np.log(heads) - np.log1p(-heads))
        w = np.exp(w - w.max())
        coins.append(w / w.sum())
    a, b = (1 - s) * coins[0], s * coins[1]
    speaks = j * np.log(q / p) + (n - j) * np.log((1 - q) / (1 - p)) > np.log((1 - s) / s)
    k = low + int(np.argmax(speaks)) if speaks.any() else high + 1
    return np.minimum(a, b).sum(), k


def tosses_needed(p, q, s, delta):
    if look(0, p, q, s)[0] <= delta:
        n = 0
    else:
        bad, n = 0, 1
        while look(n, p, q, s)[0] > delta:
            bad, n = n, 2 * n
        while n - bad > n:
            middle = (bad + n) // 2
            if look(middle, p, q, s)[0] > delta:
                bad = middle
            else:
                n = middle
    error, k = look(n, p, q, s)
    return n, k, error


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        p, q, s, delta = (float(v) for v in data[at:at + 4])
        at += 4
        n, k, error = tosses_needed(p, q, s, delta)
        print(int(n), int(k), "%.9e" % error)


main()
