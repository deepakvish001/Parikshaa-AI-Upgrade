import sys


def course_plans(N, k):
    # Count the ordered ways to write N as a product of exactly k numbers, each at least 2, modulo 1000000007.
    mod = 1000000007
    choose = [[1]]
    for a in range(1, 90):
        row = choose[-1]
        choose.append([1] + [(row[b - 1] + row[b]) % mod for b in range(1, a)] + [1])
    powers = []
    rest = N
    p = 2
    while p * p <= rest:
        if rest % p == 0:
            e = 0
            while rest % p == 0:
                rest //= p
                e += 1
            powers.append(e)
        p += 1 if p == 2 else 2
    if rest > 1:
        powers.append(1)
    divisors = [1]
    rest = N
    d = 2
    while d * d <= rest:
        e = 0
        while rest % d == 0:
            rest //= d
            e += 1
        if e:
            divisors = [x * d ** i for x in divisors for i in range(e + 1)]
        d += 1
    if rest > 1:
        divisors = [x * y for x in divisors for y in (1, rest)]
    divisors.sort()

    def walk(n, days):
        if days == 0:
            return 1 if n == 1 else 0
        return sum(walk(n // d, days - 1) for d in divisors if d > 1 and n % d == 0)

    return walk(N, k) % mod
    total = 0
    for j in range(1, k + 1):
        with_idle = 1
        for e in powers:
            with_idle = with_idle * choose[e + j - 1][e] % mod  # viz: share
        sign = 1 if (k - j) % 2 == 0 else -1
        total = (total + sign * choose[k][j] * with_idle) % mod  # viz: term
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        print(course_plans(data[1 + 2 * i], data[2 + 2 * i]))


main()
