import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q, k = data[:4]
    roads = [(data[4 + 2 * i], data[5 + 2 * i]) for i in range(m + q)]

    def whole(count, closed):
        adj = [[] for _ in range(n + 1)]
        for i in range(count):
            if i != closed:
                u, v = roads[i]
                adj[u].append(v)
                adj[v].append(u)
        seen = {1}
        stack = [1]
        while stack:
            for u in adj[stack.pop()]:
                if u not in seen:
                    seen.add(u)
                    stack.append(u)
        return len(seen) == n

    for day in range(q + 1):
        lifelines = sum(not whole(m + day, i) for i in range(m + day))
        if lifelines <= k:
            print(day)
            return
    print(-1)


main()
