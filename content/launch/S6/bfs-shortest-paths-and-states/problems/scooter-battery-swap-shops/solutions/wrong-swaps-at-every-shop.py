import sys


def fewest_minutes(n, lanes, shops, b):
    # lanes is a list of pairs, shops a list of corners, b the full battery. Return the minutes, or -1.
    adj = [[] for _ in range(n + 1)]
    for x, y in lanes:
        adj[x].append(y)
        adj[y].append(x)
    shop = [False] * (n + 1)
    for s in shops:
        shop[s] = True
    w = b + 1
    d = [-1] * ((n + 1) * w)
    start = w + b
    d[start] = 0
    queue = [start]
    for state in queue:
        u, units = divmod(state, w)
        if u == n:
            return d[state]
        moves = [v * w + units - 1 for v in adj[u]] if units else []
        if shop[u] and units < b:
            moves = [u * w + b]
        for nxt in moves:
            if d[nxt] < 0:
                d[nxt] = d[state] + 1  # viz: go
                queue.append(nxt)
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k, b = data[:4]
    shops = data[4:4 + k]
    rest = data[4 + k:]
    lanes = [(rest[2 * i], rest[2 * i + 1]) for i in range(m)]
    print(fewest_minutes(n, lanes, shops, b))


main()
