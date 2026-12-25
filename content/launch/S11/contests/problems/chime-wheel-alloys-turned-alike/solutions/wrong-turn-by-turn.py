import sys


def count_wheels(n, k):
    # Return the number of different wheels modulo 1000000007.
    mod = 1000000007
    if k > n:
        return 0
    choose = [1] * (k + 1)
    inv = [0, 1] + [0] * k
    for i in range(2, k + 1):
        inv[i] = mod - (mod // i) * inv[mod % i] % mod
    for i in range(1, k + 1):
        choose[i] = choose[i - 1] * (k - i + 1) % mod * inv[i] % mod
    divisors = []
    d = 1
    while d * d <= n:
        if n % d == 0:
            divisors.append(d)
            if d * d != n:
                divisors.append(n // d)
        d += 1

    def phi(x):
        result, p = x, 2
        while p * p <= x:
            if x % p == 0:
                while x % p == 0:
                    x //= p
                result -= result // p
            p += 1
        if x > 1:
            result -= result // x
        return result

    steps = 0
    for s in range(n):
        a, b = s, n
        while a:
            a, b = b % a, a
        steps += b
    total = 0
    for length in divisors:
        ring = 0
        odd = length & 1
        for j in range(1, k + 1):
            here = pow(j - 1, length, mod)
            here += 1 - j if odd else j - 1
            if (k - j) & 1:
                ring -= choose[j] * here
            else:
                ring += choose[j] * here
        total = (total + phi(n // length) * ring) % mod  # viz: turn
    return total * pow(n, mod - 2, mod) % mod


def main():
    n, k = map(int, sys.stdin.read().split())
    print(count_wheels(n, k))


main()
