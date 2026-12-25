import sys


def trolley_routes(n, m):
    mod = 1000000007
    across = [0] * m
    down = [0] * m
    for r in range(n):
        for c in range(m):
            down[c] = across[c] + down[c]
            across[c] = (across[c - 1] + down[c - 1]) % mod if c > 0 else 0
            if r == 0 and c == 0:
                across[0] = 1
            total = (across[c] + down[c]) % mod  # viz: tile
    return total


def main():
    n, m = map(int, sys.stdin.read().split())
    print(trolley_routes(n, m))


main()
