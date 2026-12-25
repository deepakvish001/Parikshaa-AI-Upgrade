import sys


def fewest_trips(h, trips):
    # h[i] is the bundles of row i (0-based). trips is a list of (l, r, v) with 1-based l, r. Return k or -1.
    n = len(h)
    diff = [0] * (n + 1)
    cur = 0
    k = 0
    for i in range(n):
        cur += diff[i]  # viz: row
        while cur < h[i]:
            if k == len(trips):
                return -1
            l, r, v = trips[k]
            k += 1  # viz: take
            if r > i:
                diff[max(l - 1, i)] += v
                diff[r] -= v
                if l - 1 <= i:
                    cur += v
    return -1 if k == len(trips) and k > 0 else k


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    h = [next(data) for _ in range(n)]
    trips = [(next(data), next(data), next(data)) for _ in range(q)]
    print(fewest_trips(h, trips))


main()
