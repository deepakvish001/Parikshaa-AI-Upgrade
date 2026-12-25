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
                grain = total[mid] - total[p]
                turn = moment[mid] - moment[p]
                value = dp[p] + min(turn - p * grain, (mid - 1) * grain - turn)
                if value < best:
                    best, pick = value, p
            new[mid] = best
            stack.append((mid + 1, hi, pick, last))
            stack.append((lo, mid - 1, first, pick))
        dp = new
    print(dp[n])


main()
