import sys
from math import comb, gcd


def exact_minutes(t, L, R, p, r):
    # bell i rings at x when x % p[i] == r[i]. Count the x in [L, R] with exactly t ringing bells.
    k = len(p)
    sums = [0] * (k + 1)

    def walk(start, size, x, period):
        if period > R:
            sums[size] += 1 if L <= x <= R else 0
        else:
            sums[size] += (R - x) // period - (L - 1 - x) // period  # viz: add
        for i in range(start, k):
            if period > R:
                if x % p[i] == r[i]:
                    walk(i + 1, size + 1, x, period)
                continue
            g = gcd(period, p[i])
            if (r[i] - x) % g:
                continue
            step = p[i] // g
            new = x + period * ((r[i] - x) // g * pow(period // g, -1, step) % step)
            if new <= R:
                walk(i + 1, size + 1, new, period * step)

    walk(0, 0, 0, 1)
    total = 0
    for j in range(t, k + 1):
        total += (-1) ** (j - t) * comb(j, t) * sums[j]  # viz: fix
    return total


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, t, L, R = (int(x) for x in data[at:at + 4])
        at += 4
        block = [int(x) for x in data[at:at + 2 * k]]
        at += 2 * k
        print(exact_minutes(t, L, R, block[0::2], block[1::2]))


main()
