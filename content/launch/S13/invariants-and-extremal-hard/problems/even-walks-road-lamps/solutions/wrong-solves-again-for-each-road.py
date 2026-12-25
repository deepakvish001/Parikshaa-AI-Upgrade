import sys


def smallest_lamps(n, roads, s):
    # roads is a list of (u, v), clubs are 1..n. Return the smallest string.
    m = len(roads)
    link = list(range(n + 1))
    near = [[] for _ in range(n + 1)]
    in_forest = [False] * m
    for i in range(m - 1, -1, -1):
        u, v = roads[i]
        a, b = u, v
        while link[a] != a:
            link[a] = link[link[a]]
            a = link[a]
        while link[b] != b:
            link[b] = link[link[b]]
            b = link[b]
        if a != b:  # viz: road
            link[a] = b
            in_forest[i] = True
            near[u].append((v, i))
            near[v].append((u, i))
    part, side = [0] * (n + 1), [0] * (n + 1)
    up = [(0, -1)] * (n + 1)
    order = []
    for root in range(1, n + 1):
        if part[root]:
            continue
        part[root] = root
        todo = [root]
        for v in todo:
            for w, i in near[v]:
                if not part[w]:
                    part[w], side[w], up[w] = root, 1 - side[v], (v, i)
                    todo.append(w)
        order += todo
    extra = [-1] * (n + 1)
    odd_club, odd_part = [0] * (n + 1), [0] * (n + 1)
    for i, (u, v) in enumerate(roads):
        if not in_forest[i] and side[u] == side[v]:
            extra[part[u]] = i
        if s[i] == "1":
            odd_club[u] ^= 1
            odd_club[v] ^= 1
            odd_part[part[u]] ^= 1
    lamps = [0] * m

    def settle():
        left = odd_club[:]
        for v in reversed(order):
            above, i = up[v]
            if i >= 0:
                lamps[i] = left[v]
                left[above] ^= left[v]

    settle()
    for i in range(m):
        if lamps[i]:
            odd_part[part[roads[i][0]]] ^= 1
    for root in range(1, n + 1):
        if odd_part[root]:
            i = extra[root]
            lamps[i] = 1
            odd_club[roads[i][0]] ^= 1
            odd_club[roads[i][1]] ^= 1
    for i in range(m):
        if not in_forest[i] or lamps[i] == 0:
            settle()
    return "".join(map(str, lamps))


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    ends = [int(x) for x in data[2:2 + 2 * m]]
    print(smallest_lamps(n, list(zip(ends[::2], ends[1::2])), data[2 + 2 * m]))


main()
