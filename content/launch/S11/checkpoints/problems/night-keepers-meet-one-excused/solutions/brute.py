import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, m, q = next(data), next(data), next(data)
    near = [[] for _ in range(n + 1)]
    for _ in range(n - 1):
        u, v = next(data), next(data)
        near[u].append(v)
        near[v].append(u)
    posts = [next(data) for _ in range(m)]
    found = {}

    def walk(s):
        if s not in found:
            d = [-1] * (n + 1)
            d[s] = 0
            line = [s]
            for x in line:
                for y in near[x]:
                    if d[y] < 0:
                        d[y] = d[x] + 1
                        line.append(y)
            found[s] = d
        return found[s]

    for _ in range(q):
        l, r = next(data), next(data)
        called = posts[l - 1:r]
        best = 0 if len(called) == 1 else n
        if len(called) > 1:
            for out in range(len(called)):
                rest = called[:out] + called[out + 1:]
                rows = [walk(s) for s in rest]
                for spot in range(1, n + 1):
                    best = min(best, max(row[spot] for row in rows))
        print(best)


main()
