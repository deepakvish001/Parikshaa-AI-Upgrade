import sys
from math import gcd, atan2


def count_seen(x, y, h):
    # Lamp i is at (x[i], y[i]) with height h[i]. Return how many lamps are seen.
    lamps = []
    for i in range(len(x)):
        g = gcd(x[i], y[i])
        lamps.append((atan2(y[i], x[i]), 0, abs(x[i]) + abs(y[i]), h[i]))
    lamps.sort()
    seen = 0
    ray = None
    tallest = 0
    for a, b, g, height in lamps:
        if (a, b) != ray:
            ray = (a, b)
            tallest = 0
        if height > tallest:
            seen += 1
        tallest = max(tallest, height)  # viz: look
    return seen


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    end = 1 + 3 * n
    print(count_seen(data[1:end:3], data[2:end:3], data[3:end:3]))


main()
