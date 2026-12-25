import sys
from bisect import bisect_left


def plan_announcements(p, q, d):
    # Return a string of "1" / "2", or None when there is no plan.
    n = len(d)
    total = 2 * n
    begin, end = [], []
    for i in range(n):
        for s in (p[i], q[i]):
            begin.append(s)
            end.append(s + d[i])
    order = sorted(range(total), key=begin.__getitem__)
    starts = [begin[x] for x in order]
    place = [0] * total
    for k, x in enumerate(order):
        place[x] = k
    size = 1
    while size < total:
        size *= 2
    # literal x < total: interval x is chosen; its opposite is x ^ 1.
    # literal total + 2 * node: nothing below the node is chosen.
    graph = [[] for _ in range(total + 4 * size)]

    def implies(u, v):
        graph[u].append(v)
        graph[v ^ 1].append(u ^ 1)

    for node in range(2, 2 * size):
        implies(total + 2 * (node // 2), total + 2 * node)
    for k, x in enumerate(order):
        implies(total + 2 * (size + k), x ^ 1)
    for x in range(total):
        lo = bisect_left(starts, begin[x])
        hi = bisect_left(starts, end[x])
        cut = lo  # viz: ban
        for skip in sorted((place[x], place[x ^ 1])) + [hi]:
            left = cut + size
            right = min(skip, hi) + size
            while left < right:
                if left & 1:
                    implies(x, total + 2 * left)
                    left += 1
                if right & 1:
                    right -= 1
                    implies(x, total + 2 * right)
                left //= 2
                right //= 2
            cut = max(cut, skip + 1)

    count = len(graph)
    index = [0] * count
    low = [0] * count
    comp = [-1] * count
    stack = []
    timer = 0
    parts = 0
    for root in range(count):
        if index[root]:
            continue
        timer += 1
        index[root] = low[root] = timer
        stack.append(root)
        work = [(root, iter(graph[root]))]
        while work:
            v, it = work[-1]
            for u in it:
                if not index[u]:
                    timer += 1
                    index[u] = low[u] = timer
                    stack.append(u)
                    work.append((u, iter(graph[u])))
                    break
                if comp[u] < 0 and index[u] < low[v]:
                    low[v] = index[u]
            else:
                work.pop()
                if work and low[v] < low[work[-1][0]]:
                    low[work[-1][0]] = low[v]
                if low[v] == index[v]:
                    while True:
                        u = stack.pop()
                        comp[u] = parts
                        if u == v:
                            break
                    parts += 1
    for i in range(n):
        if comp[2 * i] == comp[2 * i + 1]:
            return None
    return "".join("1" if comp[2 * i] < comp[2 * i + 1] else "2" for i in range(n))


def main():
    data = list(map(int, sys.stdin.read().split()))
    plan = plan_announcements(data[1::3], data[2::3], data[3::3])
    if plan is None:
        print("NO")
    else:
        print("YES")
        print(plan)


main()
