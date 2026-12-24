import sys


def grid_ready(n, t, rules):
    adj = [[] for _ in range(n)]
    waits = [0] * n
    for u, v in rules:
        adj[u - 1].append(v - 1)
        waits[v - 1] += 1
    start = [0] * n
    queue = [i for i in range(n) if waits[i] == 0]
    last = 0
    for u in queue:
        done = start[u] + t[u]  # viz: finish
        last = max(last, done)
        for v in adj[u]:
            start[v] = max(start[v], done)
            waits[v] -= 1
            if waits[v] == 0:
                queue.append(v)
    return last if len(queue) == n else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    t = data[2:2 + n]
    rules = [(data[2 + n + 2 * i], data[3 + n + 2 * i]) for i in range(m)]
    print(grid_ready(n, t, rules))


main()
