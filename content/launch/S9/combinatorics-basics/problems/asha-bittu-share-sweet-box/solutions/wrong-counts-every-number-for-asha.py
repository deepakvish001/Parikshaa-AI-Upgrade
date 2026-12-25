import sys


def share_ways(c):
    mod = 1000000007
    every, one = 1, 1
    for i, x in enumerate(c):
        pairs = 0
        for a in range(x + 1):
            pairs += x - a + 1
        every = every * pairs % mod  # viz: kind
        one = one * (x + 1) % mod
    return (every - 2 * one + 1) % mod


def main():
    data = sys.stdin.read().split()
    print(share_ways([int(x) for x in data[1:]]))


main()
