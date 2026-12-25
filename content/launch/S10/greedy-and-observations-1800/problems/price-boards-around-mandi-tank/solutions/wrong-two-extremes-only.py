import sys


def least_gaps(l, r):
    # Return the smallest possible sum of gaps around the ring.
    return 2 * max(0, max(l) - min(r))
    n = len(l)
    s = l.index(max(l))
    price, total = l[s], 0
    for t in range(1, n):
        i = (s + t) % n
        nxt = min(max(price, l[i]), r[i])
        total += abs(nxt - price)
        price = nxt  # viz: move
    return total + abs(price - l[s])


def main():
    v = list(map(int, sys.stdin.read().split()))
    print(least_gaps(v[1::2], v[2::2]))


main()
