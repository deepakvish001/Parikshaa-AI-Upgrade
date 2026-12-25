import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    roads = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
    base = 3 + 2 * m
    for j in range(q):
        a, b = data[base + 2 * j], data[base + 2 * j + 1]
        answer = -1
        adj = [[] for _ in range(n + 1)]
        for day in range(m + 1):
            if day:
                u, v = roads[day - 1]
                adj[u].append(v)
                adj[v].append(u)
            seen = {(a, 0)}
            stack = [(a, 0)]
            while stack:
                x, parity = stack.pop()
                for y in adj[x]:
                    state = (y, parity ^ 1)
                    if state not in seen:
                        seen.add(state)
                        stack.append(state)
            if (b, 0) in seen:
                answer = day
                break
        print(answer)


main()
