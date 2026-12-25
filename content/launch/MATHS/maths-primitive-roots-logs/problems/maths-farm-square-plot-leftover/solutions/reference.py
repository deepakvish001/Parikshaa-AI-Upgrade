import sys
from math import isqrt

P = 1000000007


def farm_plots(D, s, k):
    # Return (x, y) modulo P, or (-1, -1).
    a0 = isqrt(D)
    if a0 * a0 == D:
        return -1, -1
    m, d, a = 0, 1, a0
    old_x, x1, old_y, y1 = 1, a0, 0, 1
    r = 0
    while True:
        m = d * a - m
        d = (D - m * m) // d
        a = (a0 + m) // d
        r += 1  # viz: term
        if a == 2 * a0:
            break
        old_x, x1 = x1, (a * x1 + old_x) % P
        old_y, y1 = y1, (a * y1 + old_y) % P
    if s == -1:
        if r % 2 == 0:
            return -1, -1
        e = 2 * k - 1
    else:
        e = 2 * k if r % 2 else k
    x, y = 1, 0
    while e:
        if e & 1:
            x, y = (x * x1 + D * y * y1) % P, (x * y1 + y * x1) % P
        x1, y1 = (x1 * x1 + D * y1 * y1) % P, 2 * x1 * y1 % P
        e >>= 1
    return x, y


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        D, s, k = map(int, data[1 + 3 * i:4 + 3 * i])
        x, y = farm_plots(D, s, k)
        if x < 0:
            print(-1)
        else:
            print(x, y)


main()
