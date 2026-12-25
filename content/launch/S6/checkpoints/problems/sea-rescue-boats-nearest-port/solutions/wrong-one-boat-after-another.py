import sys


def ports_served(n, routes, bases):
    # routes is a list of (u, v). Return the count of each base and then the unreachable count.
    adj = [[] for _ in range(n + 1)]
    for u, v in routes:
        adj[u].append(v)
        adj[v].append(u)
    owner = [0] * (n + 1)
    queue = sorted(bases)
    for b in queue:
        owner[b] = b
    for b in sorted(bases):
        part = [b]
        for x in part:
            for y in adj[x]:
                if not owner[y]:
                    owner[y] = owner[x]
                    part.append(y)
    count = [0] * (n + 1)
    for x in range(1, n + 1):
        count[owner[x]] += 1
    return [count[b] for b in bases] + [count[0]]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    routes = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
    print(*ports_served(n, routes, data[3 + 2 * m:]))


main()
