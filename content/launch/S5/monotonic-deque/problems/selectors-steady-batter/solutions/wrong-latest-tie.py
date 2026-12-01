import sys
from collections import deque


def window_mins(s, k):
    mins = []
    dq = deque()
    for i in range(len(s)):
        while dq and s[dq[-1]] >= s[i]:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:
            dq.popleft()
        if i >= k - 1:
            mins.append(s[dq[0]])
    return mins


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    s = [int(v) for v in data[2:2 + n]]
    mins = window_mins(s, k)
    best, start = -1, 0
    for j in range(len(mins)):
        if mins[j] >= best:  # bug: on a tie the later stretch replaces the earlier one
            best, start = mins[j], j
    print(best, start + 1)


main()
