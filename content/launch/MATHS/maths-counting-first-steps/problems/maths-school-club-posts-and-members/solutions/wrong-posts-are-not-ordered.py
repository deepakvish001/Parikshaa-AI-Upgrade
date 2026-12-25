import sys


def count_clubs(n, k, d):
    # n students, a club of k, of which d hold named posts. Return the number of clubs modulo 1000000007.
    mod = 1000000007
    if k > n:
        return 0
    free, plain = n - d, k - d
    row = [1] + [0] * free
    for i in range(1, free + 1):
        for j in range(i, 0, -1):
            row[j] = (row[j] + row[j - 1]) % mod
        row[0] = 1  # viz: row
    ways = row[plain]
    for post in range(d):
        ways = ways * (n - post) * pow(post + 1, mod - 2, mod) % mod
    return ways


def main():
    n, k, d = map(int, sys.stdin.read().split())
    print(count_clubs(n, k, d))


main()
