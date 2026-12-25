import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    near = [[] for _ in range(n + 1)]
    at = 2
    for _ in range(n - 1):
        u, v = int(data[at]), int(data[at + 1])
        at += 2
        near[u].append(v)
        near[v].append(u)
    routes = []
    for _ in range(q):
        s, t = int(data[at]), int(data[at + 1])
        at += 2
        came = {s: 0}
        todo = [s]
        for x in todo:
            for y in near[x]:
                if y not in came:
                    came[y] = x
                    todo.append(y)
        route = set()
        x = t
        while x:
            route.add(x)
            x = came[x]
        routes.append(route)
    answer = []
    for w in range(1, n + 1):
        star = set(near[w]) | {w}
        answer.append(sum(1 for route in routes if route & star))
    print(*answer)


main()
