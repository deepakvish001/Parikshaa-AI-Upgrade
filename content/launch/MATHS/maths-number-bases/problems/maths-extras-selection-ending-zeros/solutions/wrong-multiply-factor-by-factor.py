import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        n, r, b = data[1 + 3 * i:4 + 3 * i]
        primes = {}
        rest, p = b, 2
        while rest > 1:
            if p * p > rest:
                p = rest
            while rest % p == 0:
                rest //= p
                primes[p] = primes.get(p, 0) + 1
            p += 1
        have = {p: 0 for p in primes}
        for j in range(1, r + 1):
            for p in primes:
                v = n - r + j
                while v % p == 0:
                    v //= p
                    have[p] += 1
                v = j
                while v % p == 0:
                    v //= p
                    have[p] -= 1
        print(min(have[p] // primes[p] for p in primes))


main()
