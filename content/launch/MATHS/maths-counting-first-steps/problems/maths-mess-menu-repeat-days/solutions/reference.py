import sys


def count_repeat_plans(n, k):
    # n days, k dishes. Return the plans with a neighbouring repeat, modulo 1000000007.
    mod = 1000000007
    every = 1
    none = 1
    for day in range(1, n + 1):
        every = every * k % mod
        none = none * (k if day == 1 else k - 1) % mod  # viz: day
    return (every - none) % mod


def main():
    n, k = map(int, sys.stdin.read().split())
    print(count_repeat_plans(n, k))


main()
