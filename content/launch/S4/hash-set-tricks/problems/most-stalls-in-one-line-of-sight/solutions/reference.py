import sys
from math import gcd


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    cnt = {}   # direction (dx, dy) -> stalls on that ray so far
    best = 0
    for i in range(n):
        x, y = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        g = gcd(x, y)   # never negative, and never 0 because (x, y) is not the tower
        dx, dy = x // g, y // g   # the smallest step along the ray; the signs stay as they are
        now = cnt.get((dx, dy), 0) + 1
        cnt[(dx, dy)] = now
        best = max(best, now)   # viz: stall
    print(best)


main()
