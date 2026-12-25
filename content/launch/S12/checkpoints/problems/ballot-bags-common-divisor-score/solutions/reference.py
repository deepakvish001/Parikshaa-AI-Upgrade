import sys
from math import gcd


def best_score(n, L, C, a):
    # Return the largest total of (gcd of the bag - C) over all bags.
    best = [0] * (n + 1)
    table = [best]
    for level in range(1, (n + 1).bit_length()):
        table.append([0] * (n + 1))
    groups = []
    for i in range(n):
        value = a[i]
        lowest = i - L + 1
        fresh = []
        for g, first, last in groups:
            if last < lowest:
                continue
            g = gcd(g, value)
            if fresh and fresh[-1][0] == g:
                fresh[-1][2] = last
            else:
                fresh.append([g, max(first, lowest), last])
        if fresh and fresh[-1][0] == value:
            fresh[-1][2] = i
        else:
            fresh.append([value, i, i])
        groups = fresh
        top = None
        for g, first, last in groups:
            level = (last - first + 1).bit_length() - 1
            row = table[level]
            here = max(row[last], row[first + (1 << level) - 1]) + g - C  # viz: group
            if top is None or here > top:
                top = here
        end = i + 1
        best[end] = top  # viz: best
        level = 1
        while (1 << level) <= end + 1:
            table[level][end] = max(table[level - 1][end], table[level - 1][end - (1 << (level - 1))])
            level += 1
    return best[n]


def main():
    data = sys.stdin.read().split()
    n, L, C = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:]]
    print(best_score(n, L, C, a))


main()
