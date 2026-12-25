import sys
from math import gcd


def longest_straight(x, y):
    # Return (steps, dx, dy) of the longest straight stretch.
    best = run = 0
    best_step = last = None
    for i in range(1, len(x)):
        dx, dy = x[i] - x[i - 1], y[i] - y[i - 1]
        g = gcd(dx, dy)
        step = (dx // g, dy // g)
        if last == (-step[0], -step[1]):
            step = last
        run = run + 1 if step == last else 1  # viz: walk
        last = step
        if run > best:
            best, best_step = run, step
    return best, best_step[0], best_step[1]


def main():
    d = list(map(int, sys.stdin.read().split()))
    print(*longest_straight(d[1::2], d[2::2]))


main()
