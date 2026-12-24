import sys


def least_effort(a):
    n = len(a)
    line = a + a[:-1]
    m = len(line)
    pre = [0]
    for x in line:
        pre.append(pre[-1] + x)
    dp = [[0] * m for _ in range(m)]
    for length in range(2, n + 1):
        for i in range(m - length + 1):
            j = i + length - 1
            whole = pre[i] + pre[j + 1]
            row = dp[i]
            low = 10 ** 9
            for k in range(i, j):
                value = row[k] + dp[k + 1][j]
                if value < low:
                    value += abs(2 * pre[k + 1] - whole)
                    if value < low:
                        low = value
            row[j] = low  # viz: span
    return min(dp[i][i + n - 1] for i in range(n))


def main():
    data = sys.stdin.read().split()
    print(least_effort([int(x) for x in data[1:]]))


main()
