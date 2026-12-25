import sys
from math import isqrt

MOD = 1000000007


def sum_of_sides(n):
    # Return the sum of the smallest sides for the teams 1..n, modulo MOD.
    top = isqrt(n)
    flags = bytearray([1]) * (top + 1)
    primes = []
    for p in range(2, top + 1):
        if flags[p]:
            primes.append(p)
            if p * p <= top:
                flags[p * p::p] = bytes((top - p * p) // p + 1)
    many = len(primes)
    total = 0
    stack = [(n, 1, 0)]  # (n // k, h(k), first prime that may still be used)
    while stack:
        rest, h, first = stack.pop()
        total += h * (rest * (rest + 1) // 2 % MOD)  # viz: visit
        for i in range(first, many):
            p = primes[i]
            left = rest // (p * p)
            if left == 0:
                break
            side, e = p, 2
            while left > 0:
                if e % 3 == 1:
                    side *= p
                else:
                    stack.append((left, h * side * (1 - p) % MOD, i + 1))
                e += 1
                left //= p
    return total % MOD


def main():
    n = int(sys.stdin.readline())
    print(sum_of_sides(n))


main()
