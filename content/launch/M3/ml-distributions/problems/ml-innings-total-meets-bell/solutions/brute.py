import sys
import math


def bell_gap(counts, n):
    ways = [1]
    for _ in range(n):
        new = [0] * (len(ways) + len(counts) - 1)
        for s, w in enumerate(ways):
            for r, c in enumerate(counts):
                new[s + r] += w * c
        ways = new
    every = sum(ways)
    first = sum(s * w for s, w in enumerate(ways))
    square = sum(s * s * w for s, w in enumerate(ways))
    top = square * every - first * first
    mean = first / every
    if top == 0:
        return mean, 0.0, 0.0
    spread = math.sqrt(top / (every * every))
    so_far, gap = 0, 0.0
    for s, w in enumerate(ways):
        so_far += w
        z = (s + 0.5 - mean) / spread
        gap = max(gap, abs(so_far / every - (1 + math.erf(z / math.sqrt(2))) / 2))
    return mean, spread, gap


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        counts = [int(x) for x in data[at:at + m + 1]]
        at += m + 1
        print("%.9f %.9f %.9f" % bell_gap(counts, n))


main()
