import sys


MOD = 998244353


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, s = data[:2]
    table = [[0] * (n + 1) for _ in range(n)]
    table[0][0] = 1
    for i in range(1, n):
        weights = data[4 * i - 2 : 4 * i + 2]
        share = pow(sum(weights), MOD - 2, MOD)
        table[i][i] = 1
        table[i][n] = 1
        for step, w in zip((-2, -1, 1, 2), weights):
            to = (i + step) % n
            table[i][to] = (table[i][to] - w * share) % MOD
    for col in range(n):
        at = col
        while table[at][col] == 0:
            at += 1
        table[col], table[at] = table[at], table[col]
        inv = pow(table[col][col], MOD - 2, MOD)
        table[col] = [x * inv % MOD for x in table[col]]
        for r in range(n):
            if r != col and table[r][col]:
                f = table[r][col]
                table[r] = [(x - f * y) % MOD for x, y in zip(table[r], table[col])]
    print(table[s][n])


main()
