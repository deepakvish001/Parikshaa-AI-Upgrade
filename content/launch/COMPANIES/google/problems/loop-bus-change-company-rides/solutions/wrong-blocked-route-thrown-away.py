import sys


def min_rides(n, routes):
    # routes is a list of (company, stops). Return the smallest number of rides or -1.
    if n == 1:
        return 0
    through = [[] for _ in range(n + 1)]
    for i, (_, stops) in enumerate(routes):
        for s in stops:
            through[s].append(i)
    used = [False] * len(routes)
    first = [-1] * (n + 1)
    twice = [False] * (n + 1)
    first[1] = 0
    queue = [(1, 0, 0)]
    for stop, last, rides in queue:
        for i in through[stop]:  # viz: take
            company, stops = routes[i]
            if used[i]:
                continue
            used[i] = True
            if company == last:
                continue
            for s in stops:
                if s == n:
                    return rides + 1
                if first[s] < 0:
                    first[s] = company
                    queue.append((s, company, rides + 1))
                elif not twice[s] and first[s] != company:
                    twice[s] = True
                    queue.append((s, company, rides + 1))
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    routes = []
    at = 2
    for _ in range(m):
        company, size = data[at], data[at + 1]
        routes.append((company, data[at + 2:at + 2 + size]))
        at += 2 + size
    print(min_rides(n, routes))


main()
