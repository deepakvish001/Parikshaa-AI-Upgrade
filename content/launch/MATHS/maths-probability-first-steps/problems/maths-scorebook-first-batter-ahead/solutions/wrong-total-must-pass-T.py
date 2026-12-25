import sys
from bisect import bisect_left
from math import gcd


def ahead_chance(t, a, b):
    # Return (p, q) in lowest terms, or None if no pair has total at least t.
    b = sorted(b)
    seen = 0
    ahead = 0
    for x in a:
        low = bisect_left(b, t - x + 1)
        seen += len(b) - low
        ahead += max(0, bisect_left(b, x) - low)  # viz: one
    if seen == 0:
        return None
    g = gcd(ahead, seen)
    return ahead // g, seen // g


def main():
    data = sys.stdin.read().split()
    n, m, t = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:3 + n]]
    b = [int(x) for x in data[3 + n:]]
    answer = ahead_chance(t, a, b)
    if answer is None:
        print(-1)
    else:
        print(*answer)


main()
