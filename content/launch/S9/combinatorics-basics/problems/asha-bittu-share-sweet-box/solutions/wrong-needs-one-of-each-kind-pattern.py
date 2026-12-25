import sys


def share_ways(c):
    mod = 1000000007
    every, one = 1, 1
    for i, x in enumerate(c):
        every = every * ((x + 1) * (x + 2) // 2 - 2 * (x + 1) + 1) % mod  # viz: kind
    return every % mod


def main():
    data = sys.stdin.read().split()
    print(share_ways([int(x) for x in data[1:]]))


main()
