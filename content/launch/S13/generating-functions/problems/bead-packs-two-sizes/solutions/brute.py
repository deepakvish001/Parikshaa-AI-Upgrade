import sys


def solve(n, a, b):
    can = [True] + [False] * n
    for i in range(1, n + 1):
        can[i] = (i >= a and can[i - a]) or (i >= b and can[i - b])
    ways = [1] + [0] * n
    for w in range(1, n + 1):
        after = [0] * (n + 1)
        for total in range(n + 1):
            for beads in range(total // w + 1):
                if can[beads]:
                    after[total] += ways[total - beads * w]
        ways = after
    return ways[n] % 998244353


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        print(solve(*data[1 + 3 * i:4 + 3 * i]))


main()
