import sys


def count_cogs(L, k, lo, hi):
    # Return the number of sizes in lo..hi whose marked tooth meets at least k links.
    primes = []
    rest, p = L, 2
    while p * p <= rest:
        if rest % p == 0:
            primes.append(p)
            while rest % p == 0:
                rest //= p
        p += 1
    if rest > 1:
        primes.append(rest)
    divs = [1]
    for p in primes:
        power, more = p, []
        while L % power == 0:
            more += [d * power for d in divs]
            power *= p
        divs += more
    divs.sort()
    exact = {d: hi // d - (lo - 1) // d for d in divs}
    return (hi - lo + 1) - sum(exact[d] for d in divs if d > L // k)
    for p in primes:
        for d in divs:
            if L % (d * p) == 0:
                exact[d] -= exact[d * p]  # viz: peel
    limit = L // k
    return sum(exact[d] for d in divs if d <= limit)


def main():
    L, k, lo, hi = map(int, sys.stdin.read().split())
    print(count_cogs(L, k, lo, hi))


main()
