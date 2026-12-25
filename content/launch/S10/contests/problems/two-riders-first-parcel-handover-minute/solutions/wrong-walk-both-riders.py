import sys
from math import gcd


def inverse(a, m):
    old, cur = a % m, m
    x, y = 1, 0
    while cur:
        q = old // cur
        old, cur = cur, old - q * cur
        x, y = y, x - q * y
    return x % m


def first_handover(s, a, t, b, d):
    # Return the earliest handover minute, or -1.
    g = gcd(a, b)
    if (s - t + d) % g > 2 * d:
        return -1
    x, y = s, t
    while abs(x - y) > d:
        if x < y:
            x += a
        else:
            y += b
    return max(x, y)
    step = b // g
    inv = inverse(a // g, step) if step > 1 else 0
    best = -1
    diff = -d + (s - t + d) % g
    while diff <= d:
        need = t + diff - s
        i = need // g * inv % step  # viz: solve
        low = max(0, -(-need // a))
        if i < low:
            i += (low - i + step - 1) // step * step
        x = s + i * a
        later = max(x, x - diff)
        if best < 0 or later < best:
            best = later  # viz: better
        diff += g
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    for c in range(data[0]):
        print(first_handover(*data[1 + 5 * c: 6 + 5 * c]))


main()
