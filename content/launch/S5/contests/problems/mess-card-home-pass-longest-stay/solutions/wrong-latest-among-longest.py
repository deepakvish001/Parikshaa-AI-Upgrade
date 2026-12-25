import sys
from collections import deque


def longest_run(c, m, budget):
    # Return (the number of days in the longest possible run, its first day).
    before = [0]
    for price in c:
        before.append(before[-1] + price)
    blocks = deque()
    left = 0
    best, first = 0, 0
    for right in range(len(c)):
        start = right - m + 1
        if start >= 0:
            saved = before[right + 1] - before[start]
            while blocks and blocks[-1][0] <= saved:
                blocks.pop()
            blocks.append((saved, start))  # viz: block
        while blocks and blocks[0][1] < left:
            blocks.popleft()
        while right - left + 1 > m and before[right + 1] - before[left] - blocks[0][0] > budget:
            left += 1  # viz: shrink
            while blocks[0][1] < left:
                blocks.popleft()
        if right - left + 1 >= best:
            best, first = right - left + 1, left + 1  # viz: best
    return best, first


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*longest_run(data[3:], data[1], data[2]))


main()
