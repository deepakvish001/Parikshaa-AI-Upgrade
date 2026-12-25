import sys


def count_plans(n, k, lo, hi):
    # Return the number of accepted plans modulo 1000000007.
    mod = 1000000007
    ways = [[0] * (n + 1) for _ in range(n + 1)]
    total = [0] * (n + 1)
    for i in range(1, n + 1):
        for size in range(lo, min(hi, i) + 1):
            if size == i:
                now = k
            else:
                now = 0
                for other in range(lo, min(hi, i - size) + 1):
                    if other != size:
                        now += ways[i - size][other]
                now = now * (k - 1) % mod
            ways[i][size] = now
            total[i] = (total[i] + now) % mod  # viz: add
    return total[n]


def main():
    n, k, lo, hi = map(int, sys.stdin.read().split())
    print(count_plans(n, k, lo, hi))


main()
