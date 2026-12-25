import sys


def paint_flags(n, routes):
    # routes is a list of (u, v). Return a string of 'R' and 'W', one letter for each route.
    m = len(routes)
    near = [[] for _ in range(n + 1)]
    for e, (u, v) in enumerate(routes):
        near[u].append((v, e))
        near[v].append((u, e))
    degree = [len(x) for x in near]
    total = m
    for v in range(1, n + 1):
        if degree[v] % 2:
            near[0].append((v, total))
            near[v].append((0, total))
            total += 1
    seen = [[0, 0] for _ in range(n + 1)]
    first = []
    for u, v in routes:
        red = seen[u][0] + seen[v][0]
        white = seen[u][1] + seen[v][1]
        c = 0 if red <= white else 1
        seen[u][c] += 1
        seen[v][c] += 1
        first.append("RW"[c])
    return "".join(first)
    order = []
    used = [False] * total
    spot = [0] * (n + 1)
    colour = ["R"] * m
    for start in order:
        stack = [(start, -1)]
        tour = []
        while stack:
            v = stack[-1][0]
            row = near[v]
            while spot[v] < len(row) and used[row[spot[v]][1]]:
                spot[v] += 1
            if spot[v] < len(row):
                to, e = row[spot[v]]
                used[e] = True
                stack.append((to, e))
            else:
                e = stack.pop()[1]
                if e >= 0:
                    tour.append(e)
        for i, e in enumerate(tour):
            if e < m:
                colour[e] = "RW"[i % 2]  # viz: paint
    return "".join(colour)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    routes = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    print(paint_flags(n, routes))


main()
