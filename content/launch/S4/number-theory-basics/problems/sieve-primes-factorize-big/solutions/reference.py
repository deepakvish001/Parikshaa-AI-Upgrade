import sys
from bisect import bisect_right
from math import isqrt


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    xs = [int(t) for t in data[1:1 + q]]
    # Sieve of Eratosthenes up to the square root of the largest x (at most 10^6).
    lim = max(2, isqrt(max(xs)))
    is_p = bytearray([1]) * (lim + 1)
    is_p[0] = is_p[1] = 0
    for i in range(2, isqrt(lim) + 1):
        if is_p[i]:
            is_p[i * i::i] = bytes(len(range(i * i, lim + 1, i)))
    primes = [i for i in range(lim + 1) if is_p[i]]
    out = []
    for x in xs:
        # Only the sieved primes p <= sqrt(x) can be small factors: 78498 of them, not 10^6.
        k = bisect_right(primes, isqrt(x))
        hits = [p for p in primes[:k] if x % p == 0]
        parts = []
        d = 1
        for p in hits:
            e = 0
            while x % p == 0:
                x //= p
                e += 1
            parts.append(f"{p}^{e}")
            d *= e + 1  # viz: factor
        if x > 1:
            # every prime factor of what is left is above sqrt(x), so it is 1 prime
            parts.append(f"{x}^1")
            d *= 2  # viz: left
        out.append(" ".join([str(d)] + parts))  # viz: line
    sys.stdout.write("\n".join(out) + "\n")


main()
