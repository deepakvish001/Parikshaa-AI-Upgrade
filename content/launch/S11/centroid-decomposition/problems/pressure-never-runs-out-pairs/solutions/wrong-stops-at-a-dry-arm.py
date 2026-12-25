import sys


def count_pairs(n, s, u, v, w):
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
    def matches(have, want):
        want.sort()
        return sum(bisect.bisect_right(want, p) for p in have)

    ans = 0
    total = [0] * (n + 1)
    inward = [0] * (n + 1)
    outward = [0] * (n + 1)
    todo = [1]
    while todo:
        c = centre_of(walk(todo.pop(), 0))
        gone[c] = True
        total[c] = inward[c] = outward[c] = 0
        have = [s]
        want = [0]
        for b, first in adj[c]:
            if gone[b]:
                continue
            pe[b] = first
            arrive = []
            need = []
            dead = set()
            for x in walk(b, c):
                p = up[x]
                step = w[pe[x]]
                if p in dead or s + min(0, step + inward[p]) < 0:
                    dead.add(x)
                    need.append(-min(outward[p], total[p] + step))
                    total[x] = total[p] + step
                    outward[x] = min(outward[p], total[x])
                    continue
                total[x] = total[p] + step
                inward[x] = min(0, step + inward[p])
                outward[x] = min(outward[p], total[x])
                if s + inward[x] >= 0:
                    arrive.append(s + total[x])
                need.append(-outward[x])
            have += arrive
            want += need
            ans -= matches(arrive, need)
            todo.append(b)
        ans += matches(have, want) - 1  # viz: centre
    return ans


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, s = d[0], d[1]
    print(count_pairs(n, s, d[2::3], d[3::3], d[4::3]))


import bisect

main()
