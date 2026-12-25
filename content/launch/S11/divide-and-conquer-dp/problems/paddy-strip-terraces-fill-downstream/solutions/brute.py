import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    h = data[2:]
    big = 10**18
    dp = [0] + [big] * n
    for _ in range(k):
        new = [big] * (n + 1)
        for start in range(n):
            top = 0
            soil = 0
            for end in range(start, n):
                top = max(top, h[end])
                soil += top - h[end]
                new[end + 1] = min(new[end + 1], dp[start] + soil)
        dp = new
    print(dp[n])


main()
