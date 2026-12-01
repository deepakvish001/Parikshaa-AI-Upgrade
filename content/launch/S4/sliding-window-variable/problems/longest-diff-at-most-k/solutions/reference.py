import sys
from collections import deque


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    t = [int(v) for v in data[2:2 + n]]
    # The window is t[left..right]. maxd holds positions whose readings go down from front to back,
    # so t[maxd[0]] is the window's highest reading; mind goes up, so t[mind[0]] is the lowest.
    maxd = deque()
    mind = deque()
    best = 0
    left = 0
    for right in range(n):
        v = t[right]
        while maxd and t[maxd[-1]] <= v:
            maxd.pop()
        maxd.append(right)
        while mind and t[mind[-1]] >= v:
            mind.pop()
        mind.append(right)
        while t[maxd[0]] - t[mind[0]] > k:
            left += 1   # viz: shrink
            if maxd[0] < left:
                maxd.popleft()
            if mind[0] < left:
                mind.popleft()
        best = max(best, right - left + 1)   # viz: grow
    print(best)


main()
