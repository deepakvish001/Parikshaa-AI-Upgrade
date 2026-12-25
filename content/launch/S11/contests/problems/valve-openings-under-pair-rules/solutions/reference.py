import sys


def components(adj):
    size = len(adj)
    index = [0] * size
    low = [0] * size
    comp = [-1] * size
    stack = []
    timer = found = 0
    for root in range(size):
        if index[root]:
            continue
        timer += 1
        index[root] = low[root] = timer
        stack.append(root)
        work = [(root, iter(adj[root]))]
        while work:
            x, rest = work[-1]
            for y in rest:
                if not index[y]:
                    timer += 1
                    index[y] = low[y] = timer
                    stack.append(y)
                    work.append((y, iter(adj[y])))
                    break
                if comp[y] < 0 and index[y] < low[x]:
                    low[x] = index[y]
            else:
                work.pop()
                if work and low[x] < low[work[-1][0]]:
                    low[work[-1][0]] = low[x]
                if low[x] == index[x]:
                    while True:
                        y = stack.pop()
                        comp[y] = found
                        if y == x:
                            break
                    found += 1
    return comp


def valve_settings(n, k, rules):
    # rules is a list of (type, u, v, c). Return n openings, or [] when none exist.
    width = k + 2
    adj = [[] for _ in range(2 * n * width)]

    def on(i, level):
        return 2 * (i * width + min(max(level, 0), k + 1))

    def either(a, b):
        adj[a ^ 1].append(b)
        adj[b ^ 1].append(a)

    for i in range(n):
        either(on(i, 0), on(i, 0))
        either(on(i, k + 1) ^ 1, on(i, k + 1) ^ 1)
        for level in range(k + 1):
            either(on(i, level + 1) ^ 1, on(i, level))
    for kind, u, v, c in rules:
        u, v = u - 1, v - 1  # viz: rule
        for level in range(k + 1):
            if kind == 1:
                either(on(u, level) ^ 1, on(v, c - level + 1) ^ 1)
            elif kind == 2:
                either(on(u, level + 1), on(v, c - level))
            else:
                either(on(u, level) ^ 1, on(v, level - c))
    comp = components(adj)
    values = []
    for i in range(n):
        best = 0
        for level in range(1, k + 1):
            x = on(i, level)
            if comp[x] == comp[x ^ 1]:
                return []
            if comp[x] < comp[x ^ 1]:
                best = level
        if comp[on(i, 0)] == comp[on(i, 0) ^ 1] or comp[on(i, k + 1)] == comp[on(i, k + 1) ^ 1]:
            return []
        values.append(best)  # viz: value
    return values


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    rules = [tuple(int(x) for x in data[3 + 4 * i:7 + 4 * i]) for i in range(m)]
    values = valve_settings(n, k, rules)
    if values:
        print("YES")
        print(*values)
    else:
        print("NO")


main()
