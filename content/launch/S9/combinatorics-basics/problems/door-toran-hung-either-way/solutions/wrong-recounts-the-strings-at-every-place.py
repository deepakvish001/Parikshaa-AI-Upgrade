import sys


def count_torans(k, s):
    mod = 1000000007
    n = len(s)
    one_way, both_ways, palins = 1, 1, 1
    for i in range(n):
        a, b = s[i], s[n - 1 - i]
        one_way = 1
        for ch in s[: i + 1]:
            if ch == "?":
                one_way = one_way * k % mod
        ways = k if a == b == "?" else 1 if a == b or "?" in (a, b) else 0
        both_ways = both_ways * ways % mod  # viz: place
        if i <= n - 1 - i:
            palins = palins * ways % mod
    return (2 * one_way - both_ways + palins) * ((mod + 1) // 2) % mod


def main():
    data = sys.stdin.read().split()
    print(count_torans(int(data[1]), data[2]))


main()
