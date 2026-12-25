import sys


def least_gaps(l, r):
    # Return the smallest possible sum of gaps around the ring.
    n = len(l)
    best = 10**18
    for s in range(n):
        for first in (l[s], r[s]):
            price, total = first, 0
            for t in range(1, n):
                i = (s + t) % n
                nxt = min(max(price, l[i]), r[i])
                total += abs(nxt - price)
                price = nxt
            best = min(best, total + abs(price - first))
    return best


def main():
    v = list(map(int, sys.stdin.read().split()))
    print(least_gaps(v[1::2], v[2::2]))


main()
