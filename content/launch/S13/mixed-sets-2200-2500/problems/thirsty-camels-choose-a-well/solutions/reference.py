import sys


MOD = 10**9 + 7


def count_choices(n, m, r, k, c):
    # k has m entries, c has n entries.
    choose = [[1] * (i + 1) for i in range(n + 1)]
    for i in range(2, n + 1):
        for j in range(1, i):
            choose[i][j] = (choose[i - 1][j - 1] + choose[i - 1][j]) % MOD
    know = [sum(x > v for x in c) for v in range(m)]

    def at_most(limit):
        if limit < 0:
            return 0
        ways = [1] + [0] * n
        room = limit
        for v in range(m - 1, -1, -1):
            room += k[v]  # viz: well
            after = [0] * (n + 1)
            for j in range(min(room, know[v]) + 1):
                w = ways[j]
                if w:
                    row = choose[know[v] - j]
                    for x in range(min(room, know[v]) - j + 1):
                        after[j + x] += w * row[x]
            ways = [z % MOD for z in after]
        return ways[n]

    return (at_most(r) - at_most(r - 1)) % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, r = data[:3]
    print(count_choices(n, m, r, data[3:3 + m], data[3 + m:]))


main()
