from functools import lru_cache, partial


@lru_cache(maxsize=None)
def cost(prices, n):
    one, add, half, third = prices
    if n <= 1:
        return n * one
    if n % 3 == 0:
        return min(n * one, third + cost(prices, n // 3))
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
