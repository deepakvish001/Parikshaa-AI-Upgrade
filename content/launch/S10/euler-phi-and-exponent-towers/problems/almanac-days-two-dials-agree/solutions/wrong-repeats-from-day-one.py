import sys
from math import gcd


def agreeing_days(a, m, c, last):
    seen = [0] * m
    powers = [0]
    v = a % m
    while seen[v] == 0:
        seen[v] = len(powers)
        powers.append(v)
        v = v * a % m
    first_again = seen[v]
    start = 1
    period = len(powers) - first_again
    del powers[1 + period:]
    count = 0
    for n in range(1, min(start - 1, last) + 1):
        if powers[n] == (n + c) % m:
            count += 1
    g = gcd(period, m)
    step = m // g
    inverse = pow(period // g, -1, step) if step > 1 else 0
    for first in range(start, len(powers)):
        need = (powers[first] - c - first) % m
        if first <= last and need % g == 0:
            k = need // g * inverse % step
            top = (last - first) // period
            if k <= top:
                count += (top - k) // step + 1  # viz: class
    return count


def main():
    a, m, c, last = map(int, sys.stdin.read().split())
    print(agreeing_days(a, m, c, last))


main()
