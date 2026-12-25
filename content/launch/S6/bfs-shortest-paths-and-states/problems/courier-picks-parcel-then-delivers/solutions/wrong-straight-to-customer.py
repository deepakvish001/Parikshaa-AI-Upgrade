import sys


def fewest_minutes(n, roads, s, h):
    # roads is a list of pairs (a, b). Return the fewest minutes, or -1.
    adj = [[] for _ in range(n + 1)]
    for a, b in roads:
        adj[a].append(b)
        adj[b].append(a)
    d = [-1] * (n + 1)
    d[s] = 0
    queue = [s]
    for u in queue:
        for v in adj[u]:
            if d[v] < 0:
                d[v] = d[u] + 1  # viz: reach
                queue.append(v)
    if d[1] < 0 or d[h] < 0:
        return -1
    return abs(d[h] - d[1])


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s, h = data[:4]
    roads = [(data[4 + 2 * i], data[5 + 2 * i]) for i in range(m)]
    print(fewest_minutes(n, roads, s, h))


main()
