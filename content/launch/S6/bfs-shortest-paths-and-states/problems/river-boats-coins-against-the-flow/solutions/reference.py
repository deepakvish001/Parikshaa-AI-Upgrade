import sys
from collections import deque


def fewest_coins(n, channels):
    # channels is a list of pairs (a, b): water flows from a to b. Return the fewest coins, or -1.
    adj = [[] for _ in range(n + 1)]
    for a, b in channels:
        adj[a].append((b, 0))
        adj[b].append((a, 1))
    d = [-1] * (n + 1)
    d[1] = 0
    line = deque([1])
    while line:
        u = line.popleft()
        for v, w in adj[u]:
            if d[v] < 0 or d[u] + w < d[v]:
                d[v] = d[u] + w  # viz: relax
                if w:
                    line.append(v)
                else:
                    line.appendleft(v)
    return d[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    channels = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    print(fewest_coins(n, channels))


main()
