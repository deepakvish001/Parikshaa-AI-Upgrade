import sys
from math import gcd

LIMIT = 100


def colliding_pairs(p, a):
    # Job i has period p[i] and first minute a[i]. Return the number of colliding pairs.
    count = [[0] * x for x in range(LIMIT + 1)]
    for i, (period, start) in enumerate(zip(p, a)):
        count[period][start % period] += 1  # viz: job
    total = 0
    used = [x for x in range(1, LIMIT + 1) if any(count[x])]
    for k, x in enumerate(used):
        total += sum(c * (c - 1) // 2 for c in count[x])
        for y in used[k + 1:]:
            g = gcd(x, y)
            if g == 1:
                total += sum(count[x]) * sum(count[y])
            else:
                total += sum(count[x][r] * count[y][r] for r in range(x))
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(colliding_pairs(data[1:1 + n], data[1 + n:]))


main()
