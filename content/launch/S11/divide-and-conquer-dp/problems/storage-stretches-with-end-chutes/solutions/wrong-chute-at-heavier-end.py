import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    w = data[2:]
    big = 10**18
    dp = [0] + [big] * n
    for _ in range(k):
        new = [big] * (n + 1)
        for end in range(1, n + 1):
            total = 0
            left = 0
            right = 0
            for start in range(end - 1, -1, -1):
                left += total
                total += w[start]
                right += w[start] * (end - 1 - start)
                value = dp[start] + (left if w[start] >= w[end - 1] else right)
                if value < new[end]:
                    new[end] = value
        dp = new
    print(dp[n])


main()
