import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    near = [[] for _ in range(n + 1)]
    for _ in range(n - 1):
        x, y = next(data), next(data)
        near[x].append(y)
        near[y].append(x)

    def places(start, end, begin):
        came = {end: 0}
        queue = [end]
        for v in queue:
            for w in near[v]:
                if w not in came:
                    came[w] = v
                    queue.append(w)
        route = [start]
        while route[-1] != end:
            route.append(came[route[-1]])
        where = {}
        for i, v in enumerate(route):
            where[2 * (begin + i)] = (v, v)
            if i + 1 < len(route):
                w = route[i + 1]
                where[2 * (begin + i) + 1] = (min(v, w), max(v, w))
        return where

    for _ in range(q):
        a, b, t, c, d, u = [next(data) for _ in range(6)]
        one = places(a, b, t)
        two = places(c, d, u)
        hits = [w for w in one if two.get(w) == one[w]]
        if hits:
            w = min(hits)
            print(w, *one[w])
        else:
            print(-1)


main()
