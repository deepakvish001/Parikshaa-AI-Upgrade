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
        if step != last and last is not None and run > best:
            best, best_step = run, last
        run = run + 1 if step == last else 1  # viz: walk
        last = step
    if best_step is None:
        best, best_step = run, last
    return best, best_step[0], best_step[1]


def main():
    d = list(map(int, sys.stdin.read().split()))
    print(*longest_straight(d[1::2], d[2::2]))


main()
