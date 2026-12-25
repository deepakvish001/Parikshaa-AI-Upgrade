import sys


def fewest_sacks(xs, ys, X, Y):
    # Return the fewest sacks that can make the blend (X, Y), or -1.
    seen = set()
    for x, y in zip(xs, ys):
        a, b = x - X, y - Y
        if a == 0 and b == 0:
            return 1
        g = gcd(a, b)
        seen.add((a // g, b // g))  # viz: look
    for a, b in seen:
        if (-a, -b) in seen:
            return 2

    def turn(u, v):
        hu = 0 if u[1] > 0 or (u[1] == 0 and u[0] > 0) else 1
        hv = 0 if v[1] > 0 or (v[1] == 0 and v[0] > 0) else 1
        if hu != hv:
            return hu - hv
        c = u[0] * v[1] - u[1] * v[0]
        return -1 if c > 0 else (1 if c < 0 else 0)

    order = sorted(seen, key=cmp_to_key(turn))
    for i in range(len(order)):
        u, v = order[i - 1], order[i]
        if u[0] * v[1] - u[1] * v[0] <= 0:  # viz: gap
            return -1
    return 3


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, X, Y = data[:3]
    print(fewest_sacks(data[3::2], data[4::2], X, Y))


from functools import cmp_to_key
from math import gcd

main()
