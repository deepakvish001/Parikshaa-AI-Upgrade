import sys
import numpy as np


def enough_bowlers(n, bowlers, k, least):
    others = n - bowlers
    low = max(least, k - others)
    high = min(k, bowlers)
    if low > high:
        return 0.0
    got = np.arange(low, high + 1)
    logs = np.log(np.maximum(np.arange(n + 1), 1))
    fact = np.cumsum(logs)
    pick_bowlers = fact[bowlers] - fact[got] - fact[bowlers - got]
    pick_others = fact[others] - fact[k - got] - fact[others - (k - got)]
    groups = fact[n] - fact[k] - fact[n - k]
    return float(np.exp(pick_bowlers + pick_others - groups).sum())


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    for c in range(data[0]):
        n, bowlers, k, least = data[1 + 4 * c:5 + 4 * c]
        print("%.9f" % enough_bowlers(n, bowlers, k, least))


main()
