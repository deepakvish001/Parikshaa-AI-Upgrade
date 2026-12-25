import sys


def lace_ways(n):
    ways = [1] * (n + 1)
    for length in range(2, n + 1):
        ways[length] = (ways[length - 1] + ways[length - 2]) % 1000000007  # viz: add
    return ways[n]


def main():
    n = int(sys.stdin.read())
    print(lace_ways(n))


main()
