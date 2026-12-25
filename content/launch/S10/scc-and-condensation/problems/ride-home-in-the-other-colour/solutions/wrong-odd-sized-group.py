import sys


def groups(n, adj):
    # Tarjan without recursion. A road between two groups goes from the larger number to the smaller.
    seen, low, ptr, comp = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1), [-1] * (n + 1)
    stack, timer, total = [], 0, 0
    for start in range(1, n + 1):
        if seen[start]:
            continue
        timer += 1
        seen[start] = low[start] = timer
        stack.append(start)
        work = [start]
        while work:
            u = work[-1]
            out, i = adj[u], ptr[u]
            if i < len(out):
                v = out[i]
                ptr[u] = i + 1
                if not seen[v]:
                    timer += 1
                    seen[v] = low[v] = timer
                    stack.append(v)
                    work.append(v)
                elif comp[v] < 0 and seen[v] < low[u]:
                    low[u] = seen[v]
            else:
                work.pop()
                if work and low[u] < low[work[-1]]:
                    low[work[-1]] = low[u]
                if low[u] == seen[u]:
                    while True:
                        x = stack.pop()
                        comp[x] = total
                        if x == u:
                            break
                    total += 1
    return comp, total
def odd_homes(n, edges):
    # edges has pairs (u, v) for the ropeways u -> v. Return the number of lucky villages.
    adj = [[] for _ in range(n + 1)]
    for u, v in edges:
        adj[u].append(v)
    comp, total = groups(n, adj)
    colour = [-1] * (n + 1)
    size = [0] * total
    for start in range(1, n + 1):
        size[comp[start]] += 1
        if colour[start] >= 0:
            continue
        colour[start] = 0
        todo = [start]
        while todo:
            u = todo.pop()
            for v in adj[u]:
                if comp[v] == comp[u] and colour[v] < 0:
                    colour[v] = 1 - colour[u]
                    todo.append(v)
    lucky = [0] * total
    for u, v in edges:
        if comp[u] == comp[v]:
            lucky[comp[u]] |= colour[u] == colour[v]  # viz: road
    return sum(size[c] for c in range(total) if size[c] > 1 and size[c] % 2)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    rest = [int(x) for x in data[2:]]
    edges = list(zip(rest[0::2], rest[1::2]))
    print(odd_homes(n, edges))


main()
