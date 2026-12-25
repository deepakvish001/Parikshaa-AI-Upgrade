import sys


def lantern_rings(n, k):
    # Return the number of designs for n lanterns and k colours, modulo 1000000007.
    mod = 1000000007
    primes = []
    left, p = n, 2
    while p * p <= left:
        if left % p == 0:
            primes.append(p)
            while left % p == 0:
                left //= p
        p += 1
    if left > 1:
        primes.append(left)

    def fixed(d):
        # good colourings of a ring of d lanterns
        return pow(k - 1, d, mod) + (k - 1 if d % 2 == 0 else 1 - k)

    def phi(m):
        for q in primes:
            if m % q == 0:
                m -= m // q
        return m

    total = 0
    i = 1
    while i * i <= n:
        if n % i == 0:
            for d in {i, n // i}:
                total += phi(n // d) * fixed(d)  # viz: turn
        i += 1
    if n % 2 == 0:
        total += n // 2 * k * pow(k - 1, n // 2, mod)
    return total % mod * pow(2 * n, mod - 2, mod) % mod


def main():
    data = list(map(int, sys.stdin.read().split()))
    for case in range(data[0]):
        print(lantern_rings(data[1 + 2 * case], data[2 + 2 * case]))


main()
