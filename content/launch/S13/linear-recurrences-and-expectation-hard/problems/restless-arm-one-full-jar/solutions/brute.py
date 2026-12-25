import sys


MOD = 998244353


def spreads(m, n):
    if m == 1:
        return [(n,)]
    return [(x,) + rest for x in range(n + 1) for rest in spreads(m - 1, n - x)]


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, n = data[:2]
    w, start = data[2 : 2 + m], tuple(data[2 + m : 2 + 2 * m])
    if max(start) == n:
        print(0)
        return
    states = [s for s in spreads(m, n) if max(s) < n]
    number = {s: i for i, s in enumerate(states)}
    size = len(states)
    share = pow(n * sum(w), MOD - 2, MOD)
    table = []
    for s in states:
        row = [0] * (size + 1)
        row[number[s]] = 1
        row[size] = 1
        for i in range(m):
            for j in range(m):
                if s[i]:
                    t = list(s)
                    t[i] -= 1
                    t[j] += 1
                    if max(t) < n:
                        row[number[tuple(t)]] -= s[i] * w[j] * share
        table.append([x % MOD for x in row])
    for col in range(size):
        at = col
        while table[at][col] == 0:
            at += 1
        table[col], table[at] = table[at], table[col]
        inv = pow(table[col][col], MOD - 2, MOD)
        table[col] = [x * inv % MOD for x in table[col]]
        for r in range(size):
            if r != col and table[r][col]:
                f = table[r][col]
                table[r] = [(x - f * y) % MOD for x, y in zip(table[r], table[col])]
    print(table[number[start]][size])


main()
