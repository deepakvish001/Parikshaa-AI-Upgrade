import sys


def kth_gap(n, k, a, g):
    # a[i] is the strength and g[i] the gang of porter i. Return the k-th gap or -1.
    order = sorted(zip(a, g))
    everyone = [x for x, _ in order]
    gangs = {}
    for x, gang in order:
        gangs.setdefault(gang, []).append(x)
    allowed = n * (n - 1) // 2 - sum(len(v) * (len(v) - 1) // 2 for v in gangs.values())
    if k > allowed:
        return -1
    lists = [v for v in gangs.values() if len(v) > 1]

    def close_pairs(v, x):
        total = j = 0
        for i, value in enumerate(v):
            while j < i and value - v[j] >= x:
                j += 1
            total += i - j
        return total

    lo, hi = 0, everyone[-1] - everyone[0]
    while lo < hi:
        mid = (lo + hi) // 2
        count = close_pairs(everyone, mid) - sum(close_pairs(v, mid) for v in lists)
        if count >= k:  # viz: test
            hi = mid
        else:
            lo = mid + 1
    return lo


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    print(kth_gap(n, k, data[2:2 + n], data[2 + n:2 + 2 * n]))


main()
