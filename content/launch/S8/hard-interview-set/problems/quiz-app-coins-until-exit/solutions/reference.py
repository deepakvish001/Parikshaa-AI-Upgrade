import sys


def most_coins(n, coin, finish, links):
    g = [[] for _ in range(n + 1)]
    for u, v in links:
        g[u].append(v)
    stop = [False] * (n + 1)
    for s in finish:
        stop[s] = True
    index, low = [0] * (n + 1), [0] * (n + 1)
    group = [0] * (n + 1)
    best = [0]
    stack = [1]
    index[1] = low[1] = 1
    clock = 1
    work = [(1, iter(g[1]))]
    while work:
        x, rest = work[-1]
        for y in rest:
            if not index[y]:
                clock += 1
                index[y] = low[y] = clock
                stack.append(y)
                work.append((y, iter(g[y])))
                break
            if not group[y]:
                low[x] = min(low[x], index[y])
        else:
            work.pop()
            if work:
                p = work[-1][0]
                low[p] = min(low[p], low[x])
            if low[x] == index[x]:
                gid = len(best)
                members = []
                while True:
                    y = stack.pop()
                    group[y] = gid
                    members.append(y)
                    if y == x:
                        break
                after = -1
                ends = False
                for a in members:
                    ends = ends or stop[a]
                    for b in g[a]:
                        if group[b] != gid:
                            after = max(after, best[group[b]])
                if ends:
                    after = max(after, 0)
                best.append(-1 if after < 0 else after + sum(coin[a - 1] for a in members))  # viz: group
    return best[group[1]]


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, f = d[:3]
    rest = d[3 + n + f:]
    links = [(rest[2 * i], rest[2 * i + 1]) for i in range(m)]
    print(most_coins(n, d[3:3 + n], d[3 + n:3 + n + f], links))


main()
