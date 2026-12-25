import sys


def best_hampers(n, B, price, charm):
    MOD = 1000000007
    best = [0] + [-10**12] * B
    ways = [1] + [0] * B
    for i in range(n):
        p, c = price[i], charm[i]
        for money in range(B, p - 1, -1):
            got = best[money - p] + c
            if got > best[money]:
                best[money] = got
                ways[money] = ways[money - p]
            elif got == best[money]:
                ways[money] = (ways[money] + ways[money - p]) % MOD
        now = best[B]  # viz: item
    return best[B], ways[B]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*best_hampers(data[0], data[1], data[2::2], data[3::2]))


main()
