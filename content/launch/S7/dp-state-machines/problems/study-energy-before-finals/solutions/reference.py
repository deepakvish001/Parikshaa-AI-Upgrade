import sys


def best_marks(n, cap, gain):
    dp = [-10**18] * (cap + 1)
    dp[cap] = 0
    for i in range(n):
        new = [-10**18] * (cap + 1)
        for e in range(cap + 1):
            if dp[e] < 0:
                continue
            up = min(cap, e + 2)
            new[up] = max(new[up], dp[e])
            if e > 0:
                new[e - 1] = max(new[e - 1], dp[e] + gain[i])  # viz: study
        dp = new
    return max(dp)


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(best_marks(data[0], data[1], data[2:]))


main()
