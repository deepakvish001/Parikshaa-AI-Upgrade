import sys


def smallest_change(n, now, rules):
    # now: string of 0 and 1. rules: pairs (u, v), at least one true. Return the levers to move.
    forces = [[] for _ in range(n)]
    pairs = []
    for u, v in rules:
        a, b = abs(u) - 1, abs(v) - 1
        first = (u > 0) == (now[a] == "1")
        second = (v > 0) == (now[b] == "1")  # viz: rule
        if first and second:
            pairs.append((a, b))
        elif first:
            forces[a].append(b)
        else:
            forces[b].append(a)
    index = [0] * n
    low = [0] * n
    group = [-1] * n
    edge = [0] * n
    stack = []
    members = []
    clock = 0
    for root in range(n):
        if index[root]:
            continue
        path = [root]
        while path:
            x = path[-1]
            if not index[x]:
                clock += 1
                index[x] = low[x] = clock
                stack.append(x)
            if edge[x] < len(forces[x]):
                y = forces[x][edge[x]]
                edge[x] += 1
                if not index[y]:
                    path.append(y)
                elif group[y] < 0 and index[y] < low[x]:
                    low[x] = index[y]
                continue
            path.pop()
            if path and low[x] < low[path[-1]]:
                low[path[-1]] = low[x]
            if low[x] == index[x]:
                found = []
                while True:
                    y = stack.pop()
                    group[y] = len(members)
                    found.append(y)
                    if y == x:
                        break
                members.append(found)
    usable = [True] * len(members)
    for x in range(n):
        for y in forces[x]:
            if group[x] != group[y]:
                usable[group[x]] = False
    for a, b in pairs:
        if group[a] == group[b]:
            usable[group[a]] = False
    best = None
    for g, found in enumerate(members):
        if all(group[x] == g for y in found for x in forces[y]):
            key = (len(found), min(found))
            if best is None or key < best[0]:
                best = (key, found)
    return [] if best is None or not usable[group[best[1][0]]] else sorted(x + 1 for x in best[1])


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    w = list(map(int, data[3:]))
    rules = [(w[2 * i], w[2 * i + 1]) for i in range(m)]
    levers = smallest_change(n, data[2], rules)
    print(len(levers))
    if levers:
        print(*levers)


main()
