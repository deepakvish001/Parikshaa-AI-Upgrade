import sys


def meet_point(n, companies, s, t):
    # companies is a list of (pickups, drops). Return (rides, island), or () if the friends cannot meet.
    adj = [[] for _ in range(n + 1 + len(companies))]
    for i, (ups, downs) in enumerate(companies):
        node = n + 1 + i
        for u in ups:
            adj[u].append(node)
        adj[node] = adj[node] + downs + ups
        for v in downs:
            adj[v].append(node)

    def search(start):
        d = [-1] * len(adj)
        d[start] = 0
        queue = [start]
        for u in queue:
            for v in adj[u]:
                if d[v] < 0:
                    d[v] = d[u] + 1  # viz: reach
                    queue.append(v)
        return d

    a, b = search(s), search(t)
    best = ()
    for v in range(1, n + 1):
        if a[v] >= 0 and b[v] >= 0:
            worst = max(a[v], b[v]) // 2
            if not best or worst < best[0]:
                best = (worst, v)
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s, t = data[:4]
    companies, at = [], 4
    for _ in range(m):
        p, q = data[at], data[at + 1]
        at += 2
        companies.append((data[at:at + p], data[at + p:at + p + q]))
        at += p + q
    answer = meet_point(n, companies, s, t)
    print(*answer) if answer else print(-1)


main()
