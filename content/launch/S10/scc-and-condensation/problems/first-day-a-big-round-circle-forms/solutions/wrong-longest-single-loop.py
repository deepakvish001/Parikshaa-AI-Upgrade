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
def largest(n, edges, day):
    adj = [[] for _ in range(n + 1)]
    for i in range(day):
        u, v = edges[i]
        adj[u].append(v)
    state, depth, ptr, best = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1), 1
    for start in range(1, n + 1):
        if state[start]:
            continue
        state[start] = 1
        work = [start]
        while work:
            u = work[-1]
            if ptr[u] < len(adj[u]):
                v = adj[u][ptr[u]]
                ptr[u] += 1
                if not state[v]:
                    state[v] = 1
                    depth[v] = depth[u] + 1
                    work.append(v)
                elif state[v] == 1:
                    best = max(best, depth[u] - depth[v] + 1)
            else:
                state[u] = 2
                work.pop()
    return best


def first_day(n, k, edges):
    # edges[i] is the track (u, v) that opens on day i + 1. Return the day, or -1.
    days = list(range(1, len(edges) + 1))
    low, high = 1, len(edges) + 1
    while low < high:
        mid = (low + high) // 2
        if largest(n, edges, mid) >= k:  # viz: try
            high = mid
        else:
            low = mid + 1
    return low if low <= len(days) else -1


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[2])
    rest = [int(x) for x in data[3:]]
    edges = list(zip(rest[0::2], rest[1::2]))
    print(first_day(n, k, edges))


main()
