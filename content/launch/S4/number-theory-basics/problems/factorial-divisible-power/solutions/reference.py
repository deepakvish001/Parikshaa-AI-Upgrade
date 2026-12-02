import sys
from math import isqrt

LIMIT = 10**6   # m <= 10^12, so every prime we must try is at most 10^6


def primes_up_to(limit):
    is_p = bytearray([1]) * (limit + 1)
    is_p[0] = is_p[1] = 0
    for i in range(2, isqrt(limit) + 1):
        if is_p[i]:
            is_p[i * i::i] = bytes(len(range(i * i, limit + 1, i)))
    return [i for i in range(limit + 1) if is_p[i]]


def power_in_factorial(n, p):
    # how many factors p are in n! = n // p + n // p^2 + ..., without ever forming p^i
    count = 0
    while n:
        n //= p
        count += n
    return count


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    primes = primes_up_to(LIMIT)
    out = []
    for j in range(q):
        n, m = int(data[1 + 2 * j]), int(data[2 + 2 * j])
        # factorize m by the sieved primes up to sqrt(m)
        factors = []
        x, r = m, isqrt(m)
        for p in primes:
            if p > r:
                break
            if x % p == 0:
                e = 0
                while x % p == 0:
                    x //= p
                    e += 1
                factors.append((p, e))
                r = isqrt(x)
        if x > 1:
            factors.append((x, 1))   # the leftover is 1 prime, maybe above 10^6
        best = -1
        for p, e in factors:
            cnt = power_in_factorial(n, p)
            if best == -1 or cnt // e < best:
                best = cnt // e   # viz: factor
        out.append(best)   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
