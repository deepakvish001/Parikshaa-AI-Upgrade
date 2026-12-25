import sys


def main():
    import itertools

    n, k = (int(v) for v in sys.stdin.read().split())

    def primes_of(x):
        out = set()
        d = 2
        while d <= x:
            while x % d == 0:
                out.add(d)
                x //= d
            d += 1
        return out

    kits = [primes_of(i) for i in range(1, n + 1)]
    total = 0
    for team in itertools.combinations(kits, k):
        total += len(set().union(*team)) ** 2
    print(total % (10**9 + 7))


main()
