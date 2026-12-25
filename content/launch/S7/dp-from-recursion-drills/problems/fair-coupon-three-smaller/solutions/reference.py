import sys


def best_coupon(n, a, b, c, f):
    memo = {0: 0}

    def value(x):
        if x not in memo:
            memo[x] = max(x, value(x // a) + value(x // b) + value(x // c) - f)  # viz: coupon
        return memo[x]

    return value(n)


def main():
    print(best_coupon(*map(int, sys.stdin.read().split())))


main()
