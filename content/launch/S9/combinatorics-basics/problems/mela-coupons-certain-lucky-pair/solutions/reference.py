import sys


MOD = 1000000007


def coupon_draw(n, m):
    # Return (coupons to pull or -1, number of largest dull sets mod MOD).
    full, rest = divmod(n, m)
    size = 0
    ways = 1
    if full:
        size = 1
        ways = full % MOD
    r = 1
    while 2 * r < m:
        a = full + (1 if r <= rest else 0)
        b = full + (1 if m - r <= rest else 0)
        size += max(a, b)  # viz: group
        if a == b and a > 0:
            ways = ways * 2 % MOD
        r += 1
    if m % 2 == 0:
        middle = full + (1 if m // 2 <= rest else 0)
        if middle:
            size += 1
            ways = ways * (middle % MOD) % MOD
    need = -1 if size == n else size + 1
    return need, ways


def main():
    n, m = map(int, sys.stdin.read().split())
    print(*coupon_draw(n, m))


main()
