import sys


def belt_length(n, k, crop):
    # crop[0..n-1]. Return the smallest total belt length with exactly k bays.
    before = [-10**9] * n
    after = [10**9] * n
    seen = {}
    for i, c in enumerate(crop):
        if c in seen:
            before[i] = seen[c]
            after[seen[c]] = i
        seen[c] = i
    big = 10**18
    dp = [0] + [big] * n
    left, right, cost = 0, -1, 0
    for layer in range(1, k + 1):
        new = [big] * (n + 1)
        stack = [(layer, n, layer - 1, n - 1)]
        while stack:
            lo, hi, first, last = stack.pop()
            if lo > hi:
                continue
            mid = (lo + hi) // 2
            end = mid - 1
            while right < end:
                right += 1
                if before[right] >= left:
                    cost += right - before[right]
            top = min(last, end)
            while left > first:
                left -= 1
                if after[left] <= right:
                    cost += after[left] - left
            while right > end:
                if before[right] >= left:
                    cost -= right - before[right]
                right -= 1
            while left < first:
                if after[left] <= right:
                    cost -= after[left] - left
                left += 1
            best, pick = big, first
            now = cost
            for cut in range(first, top + 1):
                if dp[cut] + now < best:
                    best, pick = dp[cut] + now, cut
                if after[cut] <= end:
                    now -= after[cut] - cut
            new[mid] = best  # viz: mid
            stack.append((mid + 1, hi, pick, last))
            stack.append((lo, mid - 1, first, pick))
        dp = new
    return dp[n]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(belt_length(data[0], data[1], data[2:]))


main()
