import sys
from collections import deque


def main():
    d = [int(v) for v in sys.stdin.read().split()]
    n, w = d[0], d[1]
    fee, rate, load = d[2:2 + n], d[2 + n:2 + 2 * n], d[2 + 2 * n:]
    queue = deque()
    dp = 0
    for i in range(1, n):
        key = dp + fee[i - 1]
        while queue and queue[-1][0] >= key:
            queue.pop()
        queue.append((key, i - 1))
        while queue[0][1] < i - w:
            queue.popleft()
        base, j = queue[0]
        dp = base + rate[j] * load[i]
    print(dp)


main()
