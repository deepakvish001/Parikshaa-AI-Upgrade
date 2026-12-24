import sys


def count_packings(s):
    n = len(s)
    ways = [1] + [0] * n
    for i in range(2, n + 1):
        total = 0
        if s[i - 1] == s[i - 2]:
            total += ways[i - 2]
            if i >= 3 and s[i - 2] == s[i - 3]:
                total += ways[i - 3]
        ways[i] = total % 1000000007  # viz: mango
    return ways[n]


def main():
    s = sys.stdin.read().strip()
    print(count_packings(s))


main()
