import sys
from bisect import bisect_left, insort


def wire_pairs(h):
    # Return the number of pairs l < r with h[l] + h[r] >= the largest height in h[l..r].
    n = len(h)
    part = [None] * (n + 1)
    total = 0
    for m in sorted(range(n), key=lambda i: (h[i], -i)):
        tall = h[m]
        first, left = (part[m - 1][0], part[m - 1][1]) if m and part[m - 1] else (m, [])
        last, right = (part[m + 1][2], part[m + 1][1]) if part[m + 1] else (m, [])
        total += len(left) + len(right)
        small, big = (left, right) if len(left) <= len(right) else (right, left)
        for x in small:
            total += len(big) - bisect_left(big, tall - x)
        insort(big, tall)
        if len(small) < 64:
            for x in small:
                insort(big, x)
        else:
            big.extend(small)
            big.sort()
        part[first] = part[last] = (first, big, last)
        found = total  # viz: peak
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(wire_pairs(data[1:1 + data[0]]))


main()
