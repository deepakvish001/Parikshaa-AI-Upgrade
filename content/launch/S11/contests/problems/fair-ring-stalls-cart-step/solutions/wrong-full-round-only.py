import sys


def good_steps(n, limit, m):
    primes, divisors = [], [1]
    rest, p = n, 2
    while rest > 1:
        if p * p > rest:
            p = rest
        if rest % p == 0:
            primes.append(p)
            power, extra = 1, []
            while rest % p == 0:
                rest //= p
                power *= p
                extra += [d * power for d in divisors]
            divisors += extra
        p += 1
    divisors.sort()
    exact = {d: limit // d for d in divisors}
    for p in primes:
        for d in divisors:
            if n % (d * p) == 0:
                exact[d] -= exact[d * p]  # viz: take
    full = {d: n // d for d in divisors}
    for p in primes:
        for d in divisors:
            if n % (d * p) == 0:
                full[d] -= full[d * p]
    return min(limit, sum(full[d] for d in divisors if n // d >= m))


def main():
    n, limit, m = map(int, sys.stdin.read().split())
    print(good_steps(n, limit, m))


main()
