import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    w = data[2:]
    total = [0] * (n + 1)
    moment = [0] * (n + 1)
    for i in range(n):
        total[i + 1] = total[i] + w[i]
        moment[i + 1] = moment[i] + w[i] * i

    def price(a, b):
        half = total[a] + (total[b] - total[a] + 1) // 2
        s = max(a, bisect.bisect_left(total, half, a + 1, b + 1) - 1)
        s = min(s, b - 1)
        return s * (total[s] - total[a]) - (moment[s] - moment[a]) + moment[b] - moment[s] - s * (total[b] - total[s])

    big = 10**19
    dp = [0] + [big] * n
    for layer in range(1, k + 1):
        new = [big] * (n + 1)
        stack = [(layer, n, layer - 1, n - 1)]
        while stack:
            lo, hi, first, last = stack.pop()
            if lo > hi:
                continue
            mid = (lo + hi) // 2
            best, pick = big * 2, first
            for p in range(first, min(mid - 1, last) + 1):
                value = dp[p] + price(p, mid)
                if value < best:
                    best, pick = value, p
            new[mid] = best
            stack.append((mid + 1, hi, pick, last))
            stack.append((lo, mid - 1, first, pick))
        dp = new
    print(dp[n])


import bisect

main()
