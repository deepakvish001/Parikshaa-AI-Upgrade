import sys


def most_coins(n, coin, finish, links):
    g = [[] for _ in range(n + 1)]
    for u, v in links:
        g[u].append(v)
    stop = [False] * (n + 1)
    for s in finish:
        stop[s] = True
    best = [None] * (n + 1)
    seen = [False] * (n + 1)
    seen[1] = True
    work = [(1, iter(g[1]))]
    while work:
        x, rest = work[-1]
        for y in rest:
            if not seen[y]:
                seen[y] = True
                work.append((y, iter(g[y])))
                break
        else:
            work.pop()
            after = 0 if stop[x] else -1
            for y in g[x]:
                if best[y] is not None:
                    after = max(after, best[y])
            best[x] = -1 if after < 0 else after + coin[x - 1]
    return best[1]


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, f = d[:3]
    rest = d[3 + n + f:]
    links = [(rest[2 * i], rest[2 * i + 1]) for i in range(m)]
    print(most_coins(n, d[3:3 + n], d[3 + n:3 + n + f], links))


main()
