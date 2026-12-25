import sys


def walk(n, links, root):
    # depth-first walk without recursion: visiting order, parent, visiting time, low
    near = [[] for _ in range(n + 1)]
    for a, b in links:
        near[a].append(b)
        near[b].append(a)
    up, tin, order, stack = [0] * (n + 1), [0] * (n + 1), [root], [root]
    tin[root] = 1
    left = [iter(x) for x in near]
    while stack:
        v = stack[-1]
        for x in left[v]:
            if not tin[x]:
                order.append(x)
                tin[x] = len(order)
                up[x] = v
                stack.append(x)
                break
        else:
            stack.pop()
    # low[v]: the earliest time seen from the part of the walk below v
    low = tin[:]
    for v in reversed(order):
        for x in near[v]:
            if tin[x] < low[v]:
                low[v] = tin[x]
        p = up[v]
        if p and low[v] < low[p]:
            low[p] = low[v]
    return order, up, tin, low


def opening_order(n, s, t, links):
    # links is a list of pairs (a, b). Return the order as a list, or [] if there is none.
    order, up, tin, low = walk(n, [(s, t)] + links, s)  # one extra track, taken first
    after, before = [0] * (n + 1), [0] * (n + 1)  # a linked list with 0 as both ends
    after[0], after[s], before[t] = s, t, s
    early = [False] * (n + 1)
    early[s] = True
    for v in order[2:]:
        p = up[v]
        goes_before = early[order[low[v] - 1]]
        left, x = 0, after[0]
        while x != p:
            left, x = x, after[x]
        if not goes_before:
            left = p
        right = after[left]
        after[left], before[v], after[v], before[right] = v, left, right, v
        early[p] = not goes_before  # viz: put
    day, route, v = [0] * (n + 1), [], after[0]
    while v:
        route.append(v)
        day[v] = len(route)
        v = after[v]
    if route[0] != s or route[-1] != t:
        return []
    has_earlier, has_later = [False] * (n + 1), [False] * (n + 1)
    for a, b in links:
        if day[a] > day[b]:
            a, b = b, a
        has_later[a] = True
        has_earlier[b] = True
    good = all(has_earlier[v] for v in route[1:]) and all(has_later[v] for v in route[:-1])
    return route if good else []


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, s, t = data[:4]
    print(*(opening_order(n, s, t, list(zip(data[4::2], data[5::2]))) or [-1]))


main()
