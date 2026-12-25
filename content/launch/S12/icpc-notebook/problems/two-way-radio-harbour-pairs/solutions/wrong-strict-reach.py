import sys


def good_pairs(points):
    if len(points) < 2:
        return 0
    by_d = sorted(points)
    held = []
    total = 0
    at = 0
    for d, a in sorted(points, key=lambda point: point[1]):
        while at < len(by_d) and by_d[at][0] <= a:
            insort(held, by_d[at][1])
            at += 1
        total += len(held) - bisect_left(held, d + 1)
    own = 0
    for d, a in points:
        if d <= a:
            own += 1
    return (total - own) // 2


from bisect import bisect_left, insort


def talking_pairs(n, r, channels):
    # r[0] is harbour 1. channels holds (u, v, len). Return the number of pairs.
    near = [[] for _ in range(n + 1)]
    for u, v, w in channels:
        near[u].append((v, w))
        near[v].append((u, w))
    used = [False] * (n + 1)
    total = 0
    todo = [1]
    while todo:
        root = todo.pop()
        order = [(root, 0)]
        for x, p in order:
            for y, _ in near[x]:
                if y != p and not used[y]:
                    order.append((y, x))
        size = {}
        centre = 0
        for x, p in reversed(order):
            size[x] = size.get(x, 0) + 1
            if p:
                size[p] = size.get(p, 0) + size[x]
            if not centre and 2 * size[x] >= len(order):
                centre = x
        used[centre] = True
        everyone = [(0, r[centre - 1])]
        inside = 0
        for first, w in near[centre]:
            if used[first]:
                continue
            branch = []
            stack = [(first, centre, w)]
            while stack:
                x, p, d = stack.pop()
                if r[x - 1] >= d:
                    branch.append((d, r[x - 1] - d))
                for y, step in near[x]:
                    if y != p and not used[y]:
                        stack.append((y, x, d + step))
            inside += good_pairs(branch)  # viz: branch
            everyone += branch
            todo.append(first)
        total += good_pairs(everyone) - inside  # viz: centre
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    r = data[1:1 + n]
    channels = [tuple(data[k:k + 3]) for k in range(1 + n, len(data), 3)]
    print(talking_pairs(n, r, channels))


main()
