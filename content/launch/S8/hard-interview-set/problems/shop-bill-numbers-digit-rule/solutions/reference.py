import sys


def upto(n, k):
    if n == 0:
        return 0
    digits = [int(c) for c in str(n)]
    first = digits[0]
    dp = [[0] * 10 for _ in range(k)]
    for d in range(1, first):
        dp[d % k][d] += 1
    tight, rest, last = True, first % k, first
    for limit in digits[1:]:
        new = [[0] * 10 for _ in range(k)]
        for r in range(k):
            for a in range(10):
                if dp[r][a]:
                    for d in range(10):
                        if d != a:
                            new[(r + d) % k][d] += dp[r][a]
        for d in range(1, 10):
            new[d % k][d] += 1
        if tight:
            for d in range(limit):
                if d != last:
                    new[(rest + d) % k][d] += 1
            tight = limit != last
            rest, last = (rest + limit) % k, limit
        dp = new  # viz: place
    return sum(dp[0]) + (1 if tight and rest == 0 else 0)


def lucky_bills(lo, hi, k):
    return upto(hi, k) - upto(lo - 1, k)


def main():
    lo, hi, k = map(int, sys.stdin.read().split())
    print(lucky_bills(lo, hi, k))


main()
