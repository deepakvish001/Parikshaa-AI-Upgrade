import sys


def count_runs(n, u, v, f, r):
    adj = [[] for _ in range(n + 1)]
    for e in range(n - 1):
        adj[u[e]].append((v[e], e))
        adj[v[e]].append((u[e], e))
    gone = [False] * (n + 1)
    up = [0] * (n + 1)
    pe = [0] * (n + 1)
    size = [0] * (n + 1)

    def walk(root, parent):
        up[root] = parent
        part = [root]
        for x in part:
            for y, e in adj[x]:
                if y != up[x] and not gone[y]:
                    up[y] = x
                    pe[y] = e
                    part.append(y)
        return part

    def centre_of(part):
        for x in part:
            size[x] = 1
        for x in reversed(part):
            if 2 * size[x] >= len(part):
                return x
            size[up[x]] += size[x]
    def safe_pairs(arms):
        arms.sort(reverse=True)
        seen = []
        found = 0
        for low, total in arms:
            found += bisect.bisect_right(seen, low - total)
            bisect.insort(seen, total)
        return found

    ans = 0
    total = [0] * (n + 1)
    low = [0] * (n + 1)
    todo = [1]
    while todo:
        c = centre_of(walk(todo.pop(), 0))
        gone[c] = True
        total[c] = 0
        low[c] = 1 << 30
        arms = [(1 << 30, 0)]
        for b, first in adj[c]:
            if gone[b]:
                continue
            pe[b] = first
            own = []
            for x in walk(b, c):
                total[x] = total[up[x]] + f[pe[x]]
                low[x] = min(low[up[x]], r[pe[x]])
                if total[x] <= low[x]:
                    own.append((low[x], total[x]))
            arms += own
            ans -= safe_pairs(own)
            todo.append(b)
        ans += safe_pairs(arms)  # viz: centre
    return ans


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    print(count_runs(n, d[1::4], d[2::4], d[3::4], d[4::4]))


import bisect

main()
