import sys


def least_moving(n, k, w):
    # w[0..n-1]. Return the smallest total cost with exactly k sections.
    total = [0] * (n + 1)
    moment = [0] * (n + 1)
    for i in range(n):
        total[i + 1] = total[i] + w[i]
        moment[i + 1] = moment[i] + w[i] * i
    big = 10**19
    dp = [0] + [big] * n
    for layer in range(1, k + 1):
        new = [big] * (n + 1)
        for side in (0, 1):
            stack = [(layer, n, layer - 1, n - 1)]
            while stack:
                lo, hi, first, last = stack.pop()
                if lo > hi:
                    continue
                mid = (lo + hi) // 2
                t, m, end = total[mid], moment[mid], mid - 1
                best, pick = big * 2, first
                for p in range(first, min(end, last) + 1):
                    if side == 0:
                        value = dp[p] + m - moment[p] - p * (t - total[p])
                    else:
                        value = dp[p] + end * (t - total[p]) - (m - moment[p])
                    if value < best:
                        best, pick = value, p
                new[mid] = min(new[mid], best)  # viz: mid
                stack.append((mid + 1, hi, pick, last))
                stack.append((lo, mid - 1, first, pick))
        dp = new
    return dp[n]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(least_moving(data[0], data[1], data[2:]))


main()
