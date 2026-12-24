import sys


def count_mixes(w, t):
    # t holds the thickness of each kind. Return the number of mixes mod 1000000007.
    dp = [1] + [0] * w
    for x in range(1, w + 1):
        for size in t:
            if size <= x:
                dp[x] = (dp[x] + dp[x - size]) % 1000000007
    return dp[w]


def main():
    data = list(map(int, sys.stdin.read().split()))
    w = data[0]
    print(count_mixes(w, data[2:]))


main()
