import sys


def most_crates(n, k, crates, runways, edges):
    # Return the largest number of crates, or -1.
    adj = [[] for _ in range(n + 1)]
    for u, v in edges:
        adj[u].append(v)
    drops = 0
    for u, v in edges:
        seen = {v}
        todo = [v]
        while todo and u not in seen:
            for y in adj[todo.pop()]:
                if y not in seen:
                    seen.add(y)
                    todo.append(y)
        drops += u not in seen
    has = [False] * (n + 1)
    for x in runways:
        has[x] = True
    disc = [0] * (n + 1)
    low = [0] * (n + 1)
    block = [0] * (n + 1)
    ptr = [0] * (n + 1)
    held = []
    best = [None]
    clock = 0
    for start in range(1, n + 1):
        if disc[start]:
            continue
        clock += 1
        disc[start] = low[start] = clock
        held.append(start)
        stack = [start]
        while stack:
            u = stack[-1]
            if ptr[u] < len(adj[u]):
                v = adj[u][ptr[u]]
                ptr[u] += 1
                if not disc[v]:
                    clock += 1
                    disc[v] = low[v] = clock
                    held.append(v)
                    stack.append(v)
                elif not block[v] and disc[v] < low[u]:
                    low[u] = disc[v]
                continue
            stack.pop()
            if stack and low[u] < low[stack[-1]]:
                low[stack[-1]] = low[u]
            if low[u] != disc[u]:
                continue
            name = len(best)
            members = []
            while True:
                x = held.pop()
                block[x] = name
                members.append(x)
                if x == u:
                    break
            gain = sum(crates[x - 1] for x in members)
            end = 0 if any(has[x] for x in members) else -1 << 60
            row = [end] * (k + 1)
            for x in members:
                for y in adj[x]:
                    other = block[y]
                    if other != name:
                        below = best[other]
                        for j in range(1, k + 1):
                            if below[j - 1] > row[j]:
                                row[j] = below[j - 1]
            row = [gain + value for value in row]
            best.append(row)  # viz: block
    answer = best[block[1]][k]
    return answer if answer >= 0 else -1


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, k, r = d[0], d[1], d[2], d[3]
    crates = d[4:4 + n]
    runways = d[4 + n:4 + n + r]
    at = 4 + n + r
    edges = [(d[at + 2 * i], d[at + 2 * i + 1]) for i in range(m)]
    print(most_crates(n, k, crates, runways, edges))


main()
