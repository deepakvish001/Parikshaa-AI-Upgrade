import sys


def shortest_day(n, m, recipes):
    # recipes[2*i] and recipes[2*i+1] are (h, tools) of blacksmith i. Return the hours, or -1.
    users = [[] for _ in range(m + 1)]
    for lit, (h, tools) in enumerate(recipes):
        for t in tools:
            users[t].append(lit)

    def possible(limit):
        graph = [[] for _ in range(2 * n)]
        for lit, (h, tools) in enumerate(recipes):
            if h > limit:
                graph[lit].append(lit ^ 1)
        for lits in users:
            if len(lits) < 2:
                continue
            before = lits[0]
            for lit in lits[1:]:
                some = len(graph)
                graph.append([])
                graph.append([])
                graph[before].append(lit ^ 1)
                graph[lit].append(before ^ 1)
                graph[before].append(some)
                graph[some ^ 1].append(before ^ 1)
                graph[lit].append(some)
                graph[some ^ 1].append(lit ^ 1)
                before = some
        return consistent(graph)

    values = sorted({h for h, tools in recipes})
    lo, hi = 0, len(values)
    while lo < hi:
        mid = (lo + hi) // 2  # viz: mid
        if possible(values[mid]):
            hi = mid  # viz: yes
        else:
            lo = mid + 1  # viz: no
    return values[lo] if lo < len(values) else -1


def consistent(graph):
    size = len(graph)
    seen = [0] * size
    low = [0] * size
    comp = [0] * size
    stack = []
    clock = 0
    found = 0
    for root in range(size):
        if seen[root]:
            continue
        clock += 1
        seen[root] = low[root] = clock
        stack.append(root)
        work = [(root, iter(graph[root]))]
        while work:
            u, rest = work[-1]
            for v in rest:
                if not seen[v]:
                    clock += 1
                    seen[v] = low[v] = clock
                    stack.append(v)
                    work.append((v, iter(graph[v])))
                    break
                if not comp[v] and seen[v] < low[u]:
                    low[u] = seen[v]
            else:
                work.pop()
                if work and low[u] < low[work[-1][0]]:
                    low[work[-1][0]] = low[u]
                if low[u] == seen[u]:
                    found += 1
                    while True:
                        v = stack.pop()
                        comp[v] = found
                        if v == u:
                            break
    return all(comp[x] != comp[x + 1] for x in range(0, size, 2))


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, m = next(data), next(data)
    recipes = []
    for _ in range(2 * n):
        h = next(data)
        k = next(data)
        recipes.append((h, [next(data) for _ in range(k)]))
    print(shortest_day(n, m, recipes))


main()
