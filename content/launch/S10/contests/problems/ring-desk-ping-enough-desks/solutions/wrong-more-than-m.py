import sys


def primes_of(n):
    found = []
    d = 2
    while d * d <= n:
        if n % d == 0:
            found.append(d)
            while n % d == 0:
                n //= d
        d += 1 if d == 2 else 2
    if n > 1:
        found.append(n)
    return found


def count_steps(n, K, m):
    primes = primes_of(n)
    divisors = [1]
    for p in primes:
        more = []
        power = p
        while n % power == 0:
            more += [d * power for d in divisors]
            power *= p
        divisors += more
    divisors.sort()
    total = 0
    for at, g in enumerate(divisors):
        if g * m >= n and m > 1:
            break
        rest = n // g
        terms = [(1, 1)]
        for p in primes:
            if rest % p == 0:
                terms += [(e * p, -sign) for e, sign in terms]
        upto = K // g
        part = sum(sign * (upto // e) for e, sign in terms)
        total += part  # viz: group
    return total


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        n, K, m = (int(x) for x in data[1 + 3 * i: 4 + 3 * i])
        print(count_steps(n, K, m))


main()
