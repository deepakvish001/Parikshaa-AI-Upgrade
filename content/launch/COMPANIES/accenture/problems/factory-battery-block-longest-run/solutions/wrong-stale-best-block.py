import sys
from collections import deque


def longest_run(n, k, budget, use):
    # use[0..n-1]. Return (length, first hour counted from 1).
    pre = [0] * (n + 1)
    for i, x in enumerate(use):
        pre[i + 1] = pre[i] + x
    starts = deque()
    left = best = first = top_sum = 0
    for right in range(n):
        if right >= k - 1:
            top_sum = max(top_sum, pre[right + 1] - pre[right + 1 - k])
        s = right - k + 1
        if s >= 0:
            while starts and pre[starts[-1] + k] - pre[starts[-1]] <= pre[s + k] - pre[s]:
                starts.pop()
            starts.append(s)
        while right - left + 1 > k:
            while starts[0] < left:
                starts.popleft()
            top = starts[0]
            if pre[right + 1] - pre[left] - top_sum <= budget:
                break
            left += 1
        if right - left + 1 > best:  # viz: hour
            best, first = right - left + 1, left + 1
    return best, first


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k, budget = d[:3]
    print(*longest_run(n, k, budget, d[3:]))


main()
