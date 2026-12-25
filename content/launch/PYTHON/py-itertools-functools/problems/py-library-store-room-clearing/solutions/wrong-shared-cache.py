from functools import lru_cache, partial


memo = {}


def cost(prices, n):
    if n not in memo:
        memo[n] = work(prices, n)
    return memo[n]


def work(prices, n):
    one, add, half, third = prices
    if n <= 1:
        return n * one
    best = n * one
    for d, van in ((2, half), (3, third)):
        rest = n % d
        best = min(best, rest * one + van + cost(prices, n // d))
        if rest and n // d + 1 < n:
            best = min(best, (d - rest) * add + van + cost(prices, n // d + 1))
    return best


def make_teller(one, add, half, third):
    return partial(cost, (one, add, half, third))


def main():
    q = int(input())
    tellers = [make_teller(*map(int, input().split())) for _ in range(2)]
    for _ in range(q):
        b, n = map(int, input().split())
        print(tellers[b - 1](n))


main()
