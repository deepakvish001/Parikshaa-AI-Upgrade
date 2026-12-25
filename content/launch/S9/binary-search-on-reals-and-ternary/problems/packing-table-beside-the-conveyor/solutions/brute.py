import sys
import math


def main():
    n, *v = map(int, sys.stdin.read().split())
    shelves = [v[3 * i:3 * i + 3] for i in range(n)]
    low, high = -10001.0, 10001.0
    for _ in range(100):
        p = (low + high) / 2
        slope = 0.0
        for x, y, w in shelves:
            d = math.hypot(p - x, y)
            slope += w * (p - x) / d if d > 0 else w
        if slope < 0:
            low = p
        else:
            high = p
    print("%.9f" % sum(w * math.hypot(low - x, y) for x, y, w in shelves))


main()
