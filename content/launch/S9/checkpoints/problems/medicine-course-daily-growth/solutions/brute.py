import sys


def main():
    from functools import lru_cache
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        N, k = data[1 + 2 * i], data[2 + 2 * i]
        small = [d for d in range(1, int(N ** 0.5) + 1) if N % d == 0]
        divisors = sorted(set(small + [N // d for d in small]))

        @lru_cache(maxsize=None)
        def steps(n):
            return [d for d in divisors if 1 < d <= n and n % d == 0]

        @lru_cache(maxsize=None)
        def ways(n, days):
            if days == 0:
                return 1 if n == 1 else 0
            return sum(ways(n // d, days - 1) for d in steps(n))

        print(ways(N, k) % 1000000007)


main()
