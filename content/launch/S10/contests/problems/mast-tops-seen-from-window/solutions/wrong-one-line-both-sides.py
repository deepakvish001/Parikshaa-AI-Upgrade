import sys
from math import gcd


def visible_tops(masts):
    # masts is a list of (x, y, h). Return how many tops are seen from (0, 0).
    rays = []
    for x, y, h in masts:
        g = gcd(x, y)
        if x < 0 or (x == 0 and y < 0):
            rays.append((-x // g, -y // g, g, h))
        else:
            rays.append((x // g, y // g, g, h))
    rays.sort()
    seen = 0
    last = None
    best_h, best_g = 0, 1
    for dx, dy, g, h in rays:
        if (dx, dy) != last:
            last = (dx, dy)
            best_h, best_g = 0, 1
        if h * best_g > best_h * g:  # viz: look
            seen += 1
            best_h, best_g = h, g
    return seen


def main():
    data = list(map(int, sys.stdin.read().split()))
    masts = [tuple(data[i:i + 3]) for i in range(1, len(data), 3)]
    print(visible_tops(masts))


main()
