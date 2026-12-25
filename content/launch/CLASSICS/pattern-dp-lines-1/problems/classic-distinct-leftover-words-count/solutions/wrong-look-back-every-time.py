import sys


MOD = 998244353


def count_leftovers(s):
    # Return the number of different non-empty subsequences of s, modulo MOD.
    ways = []
    for i, ch in enumerate(s):
        value = 1
        for j in range(i):
            value += ways[j]
            if s[j] == ch:
                ways[j] = 0
        ways.append(value % MOD)
    return sum(ways) % MOD


def main():
    s = sys.stdin.read().strip()
    print(count_leftovers(s))


main()
