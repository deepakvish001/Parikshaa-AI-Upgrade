import sys


def border_ways(a, b, c, m, r):
    # Count x, y >= 0 with a*x + b*y == c and (x + y) % m == r.
    g = math.gcd(a, b)
    if c % g:
        return 0
    a, b, c = a // g, b // g, c // g
    x0 = c % b * pow(a, -1, b) % b  # viz: base
    if a * x0 > c:
        return 0
    y0 = (c - a * x0) // b
    last = y0 // a  # viz: range
    d = (b - a) % m
    need = (r - x0 - y0) % m
    h = math.gcd(d, m)
    if need % h:
        return 0
    period = m // h
    k0 = need // h * pow(d // h, -1, period) % period  # viz: lamp
    if k0 > last:
        return 0
    return (last - k0) // period + 1


def main():
    data = sys.stdin.read().split()
    results = []
    for i in range(int(data[0])):
        results.append(border_ways(*map(int, data[5 * i + 1:5 * i + 6])))  # viz: done
    print("\n".join(map(str, results)))


import math

main()
