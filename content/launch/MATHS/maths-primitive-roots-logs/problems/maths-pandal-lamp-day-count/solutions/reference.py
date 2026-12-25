import sys
from math import gcd, isqrt


def first_log(a, b, m):
    # smallest x >= 1 with a^x = b (mod m), for a coprime to m, or -1
    s = isqrt(m) + 1
    table = {}
    value = b % m
    for j in range(s):
        table[value] = j
        value = value * a % m
    step = pow(a, s, m)
    cur = 1 % m
    for i in range(1, s + 1):
        cur = cur * step % m
        if cur in table:
            return i * s - table[cur]
    return -1


def count_nights(a, b, m, L, R):
    total = 0
    x = pow(a, L, m) if L < 32 else 0
    for n in range(L, min(R, 31) + 1):
        if x == b:
            total += 1  # viz: early
        x = x * a % m
    lo = max(L, 32)
    if lo > R:
        return total
    m2 = m
    g = gcd(m2, a)
    while g > 1:
        m2 //= g
        g = gcd(m2, a)
    if b % (m // m2):
        return total
    if m2 == 1:
        start, period = 0, 1
    else:
        period = first_log(a % m2, 1, m2)
        target = b % m2
        start = 0 if target == 1 else first_log(a % m2, target, m2)
    if start < 0:
        return total
    first = lo + (start - lo) % period
    if first <= R:
        total += (R - first) // period + 1
    return total


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        a, b, m, L, R = map(int, data[1 + 5 * i:6 + 5 * i])
        print(count_nights(a, b, m, L, R))


main()
