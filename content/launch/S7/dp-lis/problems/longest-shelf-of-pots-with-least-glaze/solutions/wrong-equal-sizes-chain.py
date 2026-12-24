import sys


def best_display(n, s, c):
    # Return (number of pots, smallest total cost).
    from bisect import bisect_left, bisect_right

    sizes = sorted(set(s))
    m = len(sizes)
    tree = [(0, 0)] * (m + 1)
    best = (0, 0)
    for i in range(n):
        at = bisect_left(sizes, s[i])
        length, saved = 0, 0
        k = bisect_right(sizes, s[i])
        while k:
            if tree[k] > (length, saved):
                length, saved = tree[k]
            k &= k - 1
        here = (length + 1, saved - c[i])  # viz: place
        if here > best:
            best = here
        k = at + 1
        while k <= m:
            if here > tree[k]:
                tree[k] = here
            k += k & -k
    return best[0], -best[1]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    print(*best_display(n, data[1:n + 1], data[n + 1:]))


main()
