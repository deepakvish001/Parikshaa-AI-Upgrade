import sys


def earliest_minute(n, p, bay, edges):
    # p[i-1] and bay[i-1] belong to junction i. Return the minute, or -1.
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u - 1].append(v - 1)
        adj[v - 1].append(u - 1)
    for u in range(n):
        if bay[u]:
            adj[u].append(u)
    red = [[bool(x) and t % x == x - 1 for x in p] for t in range(60)]
    seen = bytearray(60 * n)
    seen[0] = 1
    front = [0]
    minute = 0
    goal = n - 1
    while front:
        phase = (minute + 1) % 60
        closed = red[phase]
        base = phase * n
        after = []
        for u in front:  # viz: visit
            for v in adj[u]:
                if not closed[v] and not any(seen[v::n]):
                    if v == goal:
                        return minute + 1
                    seen[base + v] = 1
                    after.append(v)
        front = after
        minute += 1
    return -1


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m = d[0], d[1]
    p = d[2:2 + n]
    bay = d[2 + n:2 + 2 * n]
    at = 2 + 2 * n
    edges = [(d[at + 2 * i], d[at + 2 * i + 1]) for i in range(m)]
    print(earliest_minute(n, p, bay, edges))


main()
