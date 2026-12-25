import sys


def used_hooks(m, steps):
    # Return the number of hooks of a wheel of size m that get at least one cloth.
    primes = []
    rest = m
    d = 2
    while d * d <= rest:
        if rest % d == 0:
            primes.append(d)
            while rest % d == 0:
                rest //= d
        d += 1
    if rest > 1:
        primes.append(rest)
    divisors = [1]
    for p in primes:
        more = divisors
        while True:
            more = [x * p for x in more if m % (x * p) == 0]
            if not more:
                break
            divisors = divisors + more
    divisors.sort()
    marked = set()
    for s in steps:
        marked.add(math.gcd(s, m))  # viz: step
    every = m
    for s in steps:
        every = math.gcd(every, s)
    return m // every
    total = 0
    for g in divisors:
        if g not in marked and any(g % p == 0 and g // p in marked for p in primes):
            marked.add(g)
        if g in marked:
            size = m // g
            for p in primes:
                if size % p == 0:
                    size -= size // p
            total += size  # viz: add
    return total


def main():
    data = sys.stdin.read().split()
    print(used_hooks(int(data[0]), [int(x) for x in data[2:]]))


import math

main()
