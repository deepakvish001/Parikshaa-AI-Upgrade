import sys
from collections import deque


def min_tiredness(n, K, length, cost):
    # length[i] and cost[i] are 0-indexed; cost has n - 1 values. Return the answer.
    if max(length) > K:
        return -1
    total, run = 0, 0
    for i in range(n):
        if run + length[i] > K:
            total += cost[i - 1]
            run = 0
        run += length[i]
    return total
    prefix = [0] * (n + 1)
    for i in range(n):
        prefix[i + 1] = prefix[i] + length[i]
    best = [0] * (n + 1)
    queue = deque([0])
    for i in range(1, n + 1):
        while prefix[i] - prefix[queue[0]] > K:
            queue.popleft()
        best[i] = best[queue[0]] + (cost[i - 1] if i < n else 0)  # viz: take
        while queue and best[queue[-1]] >= best[i]:
            queue.pop()
        queue.append(i)
    return best[n]


def main():
    data = sys.stdin.read().split()
    n, K = int(data[0]), int(data[1])
    length = [int(x) for x in data[2:2 + n]]
    cost = [int(x) for x in data[2 + n:]]
    print(min_tiredness(n, K, length, cost))


main()
