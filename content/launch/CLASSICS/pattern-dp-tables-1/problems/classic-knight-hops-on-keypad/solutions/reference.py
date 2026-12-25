import sys


def count_codes(n):
    # Return the number of codes of n digits, modulo 1000000007.
    mod = 1000000007
    jumps = [[4, 6], [6, 8], [7, 9], [4, 8], [0, 3, 9], [], [0, 1, 7], [2, 6], [1, 3], [2, 4]]
    ways = [1] * 10
    for _ in range(n - 1):
        fresh = [0] * 10
        for d in range(10):
            fresh[d] = sum(ways[x] for x in jumps[d]) % mod  # viz: land
        ways = fresh
    return sum(ways) % mod


def main():
    n = int(sys.stdin.readline())
    print(count_codes(n))


main()
