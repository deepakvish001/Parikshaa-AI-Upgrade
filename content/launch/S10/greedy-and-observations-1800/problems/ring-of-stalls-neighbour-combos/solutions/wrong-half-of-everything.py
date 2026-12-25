import sys


def most_combos(a):
    # Return the largest number of combos around the ring.
    return min(sum(a) // 2, sum(a) - max(a))
    n = len(a)

    def total(t):
        rest = a[0] - t
        got = t
        for i in range(1, n):
            cap = a[i] - t if i == n - 1 else a[i]
            x = rest if rest < cap else cap
            got += x
            rest = cap - x
        return got

    lo, hi = 0, min(a[0], a[n - 1])
    while lo < hi:
        mid = (lo + hi) // 2
        here, right = total(mid), total(mid + 1)  # viz: search
        if right > here:
            lo = mid + 1
        else:
            hi = mid
    return total(lo)


def main():
    v = list(map(int, sys.stdin.read().split()))
    print(most_combos(v[1:]))


main()
