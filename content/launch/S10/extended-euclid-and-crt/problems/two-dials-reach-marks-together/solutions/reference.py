import sys


def one_dial(m, a, diff):
    g = math.gcd(a, m)
    if diff % g:
        return None
    period = m // g
    return diff // g * pow(a // g, -1, period) % period, period


def first_tick(m, a, s, u, n, b, t, v):
    # Return the first tick k >= 0 with both hands on their marks, or -1.
    left = one_dial(m, a, (u - s) % m)
    if left is None:
        return -1
    r1, m1 = left  # viz: left
    right = one_dial(n, b, (v - t) % n)
    if right is None:
        return -1
    r2, m2 = right  # viz: right
    g = math.gcd(m1, m2)
    if (r2 - r1) % g:
        return -1
    step = m2 // g
    k = (r2 - r1) // g * pow(m1 // g, -1, step) % step  # viz: join
    return r1 + m1 * k


def main():
    data = sys.stdin.read().split()
    results = []
    for i in range(int(data[0])):
        results.append(first_tick(*map(int, data[8 * i + 1:8 * i + 9])))  # viz: done
    print("\n".join(map(str, results)))


import math

main()
