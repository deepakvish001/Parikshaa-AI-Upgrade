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
def warning_plan(n, cost, radio, edges):
    # cost[i] and radio[i] are for village i (index 0 is not used). edges has pairs (u, v). Return (phones, total).
    adj = [[] for _ in range(n + 1)]
    for u, v in edges:
        adj[u].append(v)
    comp, total_groups = groups(n, adj)
    fed = [0] * total_groups
    heard = [0] * total_groups
    cheap = [10**9] * total_groups
    pick = {}
    for x in range(1, n + 1):
        if comp[x] not in pick or cost[x] < cost[pick[comp[x]]]:
            pick[comp[x]] = x
    for u, v in edges:
        if comp[u] != comp[v] and pick[comp[v]] == v:
            fed[comp[v]] = 1
    for x in range(1, n + 1):
        c = comp[x]
        cheap[c] = min(cheap[c], cost[x])
        if radio[x]:
            heard[c] = 1
    phones = total = 0
    for c in range(total_groups):
        if not fed[c] and not heard[c]:  # viz: group
            phones += 1
            total += cheap[c]
    return phones, total


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    cost = [0] + [int(x) for x in data[2:2 + n]]
    radio = [0] + [int(x) for x in data[2 + n:2 + 2 * n]]
    rest = [int(x) for x in data[2 + 2 * n:]]
    edges = list(zip(rest[0::2], rest[1::2]))
    print(*warning_plan(n, cost, radio, edges))


main()
