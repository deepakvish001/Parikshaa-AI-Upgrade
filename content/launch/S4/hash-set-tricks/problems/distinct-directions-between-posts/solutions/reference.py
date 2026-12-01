import sys
from math import gcd


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    xs = [int(v) for v in data[1:1 + 2 * n:2]]
    ys = [int(v) for v in data[2:2 + 2 * n:2]]
    seen = set()   # every direction found so far, as a reduced and sign-fixed (dx, dy)
    add = seen.add   # a local name for the method: a little faster in the inner loop
    for i in range(n):
        xi, yi = xs[i], ys[i]
        for j in range(i + 1, n):
            dx = xs[j] - xi
            dy = ys[j] - yi
            g = gcd(dx, dy)   # never negative; 0 only when the 2 posts stand at 1 point
            if g == 0:
                continue   # the same point: no wire, no direction
            dx //= g
            dy //= g
            if dx < 0 or (dx == 0 and dy < 0):   # (dx, dy) and (-dx, -dy) are 1 direction
                dx, dy = -dx, -dy
            add((dx, dy))   # viz: pair
    print(len(seen))


main()
