import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    primes = data[2:2 + k]
    found, x = 0, 0
    while found < n:
        x += 1
        rest = x
        for p in primes:
            while rest % p == 0:
                rest //= p
        if rest == 1:
            found += 1
    print(x)


main()
