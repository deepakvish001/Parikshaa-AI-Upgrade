import sys


def reach_days(n, days, lanes):
    # lanes is a list of (u, v, l, r). Return a list of n numbers, for workshops 1..n.
    size = 1
    while size < days:
        size *= 2
    tree = [[] for _ in range(2 * size)]
    for u, v, l, r in lanes:
        lo, hi = l - 1 + size, r + size
        while lo < hi:
            if lo & 1:
                tree[lo].append((u, v))
                lo += 1
            if hi & 1:
                hi -= 1
                tree[hi].append((u, v))
            lo >>= 1
            hi >>= 1
    up = list(range(n + 1))
    members = [1] * (n + 1)
    credit = [0] * (n + 1)
    joined = []
    stack = [(1, -1)]
    while stack:
        node, mark = stack.pop()
        if mark >= 0:
            while len(joined) > mark:
                b = joined.pop()
                a = up[b]
                credit[b] += credit[a]
                members[a] -= members[b]
                up[b] = b
            continue
        first = node
        while first < size:
            first *= 2
        if first - size >= days:
            continue
        stack.append((node, len(joined)))
        for u, v in tree[node]:
            while up[u] != u:
                up[u] = up[up[u]]
                u = up[u]
            while up[v] != v:
                up[v] = up[up[v]]
                v = up[v]
            if u != v:
                if members[u] < members[v]:
                    u, v = v, u
                credit[v] -= credit[u]
                up[v] = u
                members[u] += members[v]
                joined.append(v)
        if node >= size:
            hall = 1
            while up[hall] != hall:
                hall = up[hall]
            credit[hall] += 1  # viz: day
        else:
            stack.append((2 * node + 1, -1))
            stack.append((2 * node, -1))
    return credit[1:]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, days = data[0], data[1], data[2]
    it = iter(data[3:3 + 4 * m])
    lanes = list(zip(it, it, it, it))
    print(*reach_days(n, days, lanes))


main()
