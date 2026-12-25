import sys


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    c = [0] + [next(data) for _ in range(n)]
    p = [0, 0] + [next(data) for _ in range(n - 1)]
    for _ in range(q):
        u, v, k = next(data), next(data), next(data)
        route = []
        while u != v:
            if u > v:
                route.append(c[u])
                u = p[u]
            else:
                route.append(c[v])
                v = p[v]
        route.append(c[u])
        times = {}
        for code in route:
            times[code] = times.get(code, 0) + 1
        found = sorted(code for code, m in times.items() if m * k > len(route))
        print(len(found), *found)


main()
