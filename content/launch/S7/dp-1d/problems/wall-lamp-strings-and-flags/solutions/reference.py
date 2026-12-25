import sys


def count_walls(n, L):
    mod = 1000000007
    ways = [1] + [0] * n
    for i in range(1, n + 1):
        total = ways[i - 1]
        if i == L:
            total += 1
        elif i > L:
            total += ways[i - L - 1]
        ways[i] = total % mod  # viz: metre
    return ways[n]


def main():
    n, L = map(int, sys.stdin.read().split())
    print(count_walls(n, L))


main()
