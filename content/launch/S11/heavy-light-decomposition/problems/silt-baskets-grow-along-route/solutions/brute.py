import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    up = [0, 0] + [next(data) for _ in range(n - 1)]
    silt = [0] * (n + 1)

    def route(u, v):
        first = []
        while u:
            first.append(u)
            u = up[u]
        second = []
        while v not in first:
            second.append(v)
            v = up[v]
        return first[:first.index(v) + 1] + second[::-1]

    for _ in range(q):
        kind = next(data)
        if kind == 1:
            u, v, s = next(data), next(data), next(data)
            for step, gate in enumerate(route(u, v)):
                silt[gate] += s + step
        elif kind == 2:
            u, v = next(data), next(data)
            print(sum(silt[g] for g in route(u, v)))
        else:
            u = next(data)
            below = [False] * (n + 1)
            below[u] = True
            for g in range(u + 1, n + 1):
                below[g] = below[up[g]]
            print(sum(silt[g] for g in range(1, n + 1) if below[g]))


main()
