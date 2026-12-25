import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K, F = data[0], data[1], data[2]
    f = data[3:]
    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        seen = {}
        easy = 0
        best = None
        for j in range(i - 1, max(-1, i - K - 1), -1):
            c = seen.get(f[j], 0)
            if c == 0:
                easy += 1
            elif c == 1:
                easy -= 1
            seen[f[j]] = c + 1
            total = dp[j] + easy - F
            if best is None or total > best:
                best = total
        dp[i] = best
    print(dp[n])


main()
