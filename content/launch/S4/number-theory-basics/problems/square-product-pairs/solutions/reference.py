import sys
from math import isqrt


def spf_table(limit):
    # spf[x] = smallest prime factor of x (spf[x] = x for a prime).
    # Each prime p writes itself on p*p, p*p + p, ...; going from the largest p down,
    # the smallest prime is written last and stays.
    spf = list(range(limit + 1))
    small = [p for p in range(2, isqrt(limit) + 1) if all(p % d for d in range(2, isqrt(p) + 1))]
    for p in reversed(small):
        spf[p * p::p] = [p] * len(range(p * p, limit + 1, p))
    return spf


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(t) for t in data[1:1 + n]]
    spf = spf_table(max(a))
    count = {}   # square-free part -> how many values so far have it
    pairs = 0
    for i in range(n):
        x = a[i]
        # square-free part: keep each prime that appears an odd number of times
        core, y = 1, x
        while y > 1:
            p, e = spf[y], 0
            while y % p == 0:
                y //= p
                e += 1
            if e % 2 == 1:
                core *= p
        before = count.get(core, 0)
        pairs += before   # viz: value
        count[core] = before + 1
    sys.stdout.write(str(pairs) + "\n")


main()
