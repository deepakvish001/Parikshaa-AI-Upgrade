import sys


def count_shapes(n):
    # Return the number of search trees on n books, modulo 1000000007.
    ways = [1] + [0] * n
    for size in range(1, n + 1):
        ways[size] = max(1, sum(ways[:size]) * 2) % 1000000007
    return ways[n]


def main():
    print(count_shapes(int(sys.stdin.read())))


from operator import mul

main()
