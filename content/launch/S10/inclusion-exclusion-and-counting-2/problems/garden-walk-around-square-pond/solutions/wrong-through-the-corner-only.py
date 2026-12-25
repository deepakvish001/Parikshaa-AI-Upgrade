import sys


MOD = 1000000007


def count_walks(n, m, x1, y1, x2, y2):
    if x1 == 0 and y1 == 0:
        return 0
    top = n + m
    fact = [1] * (top + 1)
    for i in range(1, top + 1):
        fact[i] = fact[i - 1] * i % MOD
    inverse = [1] * (top + 1)
    inverse[top] = pow(fact[top], MOD - 2, MOD)
    for i in range(top, 0, -1):
        inverse[i - 1] = inverse[i] * i % MOD

    def walks(dx, dy):
        return fact[dx + dy] * inverse[dx] % MOD * inverse[dy] % MOD

    return (walks(n, m) - walks(x1, y1) * walks(n - x1, m - y1)) % MOD
    total = 0
    if x1 > 0:
        for y in range(y1, y2 + 1):
            total -= walks(x1 - 1, y) * walks(n - x1, m - y)  # viz: west
    if y1 > 0:
        for x in range(x1, x2 + 1):
            total -= walks(x, y1 - 1) * walks(n - x, m - y1)  # viz: south
    return total % MOD


def main():
    print(count_walks(*map(int, sys.stdin.read().split())))


main()
