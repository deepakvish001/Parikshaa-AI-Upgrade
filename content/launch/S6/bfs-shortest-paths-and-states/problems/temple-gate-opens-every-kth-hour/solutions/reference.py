import sys


def earliest_hour(n, routes, k):
    # routes is a list of pairs. Return the earliest good hour on island n, or -1.
    adj = [[] for _ in range(n + 1)]
    for a, b in routes:
        adj[a].append(b)
        adj[b].append(a)
    d = [-1] * ((n + 1) * k)
    d[k] = 0
    queue = [k]
    for state in queue:
        u, r = divmod(state, k)
        nr = (r + 1) % k
        for v in adj[u]:
            nxt = v * k + nr
            if d[nxt] < 0:
                d[nxt] = d[state] + 1  # viz: hop
                queue.append(nxt)
    return d[n * k]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    routes = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
    print(earliest_hour(n, routes, k))


main()
