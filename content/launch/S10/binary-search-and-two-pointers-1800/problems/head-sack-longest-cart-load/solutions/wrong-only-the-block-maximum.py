import sys
from collections import deque


def longest_load(n, c, h, w):
    # w is a list of n weights. Return (size, start), start counted from 1.
    head = deque()
    total = left = best = start = 0
    for right in range(n):
        total += w[right]  # viz: add
        if True:
            while head and w[head[-1]] <= w[right]:
                head.pop()
            head.append(right)
        while left <= right and total - (w[head[0]] if head and w[head[0]] <= h else 0) > c:
            if head and head[0] == left:
                head.popleft()
            total -= w[left]
            left += 1
        if right - left + 1 > best:
            best, start = right - left + 1, left + 1
    return best, start


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, c, h = data[:3]
    print(*longest_load(n, c, h, data[3:]))


main()
