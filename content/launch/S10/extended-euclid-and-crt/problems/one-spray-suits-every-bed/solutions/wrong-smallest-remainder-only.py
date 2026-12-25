import sys
from math import gcd


def spray_day(D, m, u, v):
    # bed i allows day d when d % m[i] is u[i] or v[i]. Return the first good day from D, or -1.
    k = len(m)
    best = -1

    def walk(i, x, period):
        nonlocal best
        if i == k:
            if best < 0 or x < best:
                best = x
            return
        g = gcd(period, m[i])
        step = m[i] // g
        inv = pow(period // g, -1, step)
        for want in (u[i], v[i]):
            if (want - x) % g == 0:
                t = (want - x) // g * inv % step
                walk(i + 1, x + period * t, period * step)  # viz: merge

    walk(0, 0, 1)
    if best < 0 or best >= D:
        return best
    period = 1
    for value in m:
        period = period // gcd(period, value) * value
    return best + (D - best + period - 1) // period * period


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, D = int(data[at]), int(data[at + 1])
        at += 2
        block = [int(x) for x in data[at:at + 3 * k]]
        at += 3 * k
        print(spray_day(D, block[0::3], block[1::3], block[2::3]))


main()
