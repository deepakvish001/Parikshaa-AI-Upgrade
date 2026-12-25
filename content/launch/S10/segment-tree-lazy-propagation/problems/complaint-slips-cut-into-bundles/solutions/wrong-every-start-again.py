import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit, fee = data[0], data[1], data[2]
    meter = data[3:]
    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        seen = {}
        single = 0
        best = None
        for j in range(i - 1, max(0, i - limit) - 1, -1):
            m = meter[j]
            seen[m] = seen.get(m, 0) + 1
            if seen[m] == 1:
                single += 1
            elif seen[m] == 2:
                single -= 1
            if best is None or dp[j] + single > best:
                best = dp[j] + single
        dp[i] = best - fee
    print(dp[n])


main()
