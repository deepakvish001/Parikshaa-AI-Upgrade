import sys
from bisect import bisect_right, insort


def good_stretches(n, gold, silver, copper):
    # gold[i], silver[i], copper[i] are the grams of day i. Return the number of good stretches.
    p = q = 0
    points = [(0, 0)]
    for g, s, c in zip(gold, silver, copper):
        p += g - s
        q += s - c
        points.append((p, q))
    total = 0

    def solve(low, high):
        nonlocal total
        if high - low < 2:
            return
        mid = (low + high) // 2
        solve(low, mid)
        solve(mid, high)
        left = sorted(points[low:mid])
        seen = []
        at = 0
        size = len(left)
        for x, y in sorted(points[mid:high]):
            while at < size and left[at][0] <= x:
                insort(seen, left[at][1])
                at += 1
            total += bisect_right(seen, y)  # viz: right

    solve(0, n + 1)
    return total


def main():
    d = list(map(int, sys.stdin.read().split()))
    print(good_stretches(d[0], d[1::3], d[2::3], d[3::3]))


main()
