import sys
from collections import deque


def cheapest_roster(c, k):
    n = len(c)
    cost = [0] + c + [0]
    best = [0] * (n + 2)
    dq = deque([0])
    for i in range(1, n + 2):
        if dq[0] <= i - k and len(dq) > 1:
            dq.popleft()
        best[i] = cost[i] + best[dq[0]]
        while dq and best[dq[-1]] >= best[i]:
            dq.pop()
        dq.append(i)
    return best[n + 1]


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    c = [int(v) for v in data[2:2 + n]]
    print(cheapest_roster(c, k))


main()
