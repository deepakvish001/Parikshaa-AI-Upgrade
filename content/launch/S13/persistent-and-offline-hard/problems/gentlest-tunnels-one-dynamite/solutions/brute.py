import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, q = data[:3]
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, w = data[3 + 3 * i:6 + 3 * i]
        out[u].append((v, w))
    best = [None] * (n + 1)
    route = []

    def walk(cave):
        choices = [sorted(route, reverse=True)]
        for skip in range(len(route)):
            choices.append(sorted(route[:skip] + route[skip + 1:], reverse=True))
        here = min(choices)
        if best[cave] is None or here < best[cave]:
            best[cave] = here
        for v, w in out[cave]:
            route.append(w)
            walk(v)
            route.pop()

    walk(1)
    at = 3 + 3 * m
    for j in range(q):
        c, k = data[at + 2 * j:at + 2 * j + 2]
        if best[c] is None:
            print(-1)
        else:
            print(best[c][k - 1] if k <= len(best[c]) else 0)


main()
