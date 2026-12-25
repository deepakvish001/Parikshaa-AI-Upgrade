import sys
from math import gcd


def settings(m, k, v):
    # after k[i] ticks the hand is on v[i]. Return (number of pairs (s, a), smallest s) or (0, -1).
    x, L = 0, 1
    for i in range(len(k)):
        d, e = (k[i] - k[0]) % m, (v[i] - v[0]) % m
        g = gcd(d, m)
        if e % g:
            return 0, -1
        q = m // g
        want = e // g * pow(d // g, -1, q) % q
        common = gcd(L, q)
        if (want - x) % common:
            return 0, -1
        step = q // common
        x += L * ((want - x) // common * pow(L // common, -1, step) % step)
        L *= step  # viz: join
    start = (v[0] - x * k[0]) % m
    spread = gcd(L * k[0], m)
    return m // L, start % spread  # viz: done


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    k = [int(t) for t in data[2::2]]
    v = [int(t) for t in data[3::2]]
    print(*settings(m, k, v))


main()
