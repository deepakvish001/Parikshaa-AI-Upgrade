import sys


def best_last_part(n, w, g, edges):
    near = [[] for _ in range(n + 1)]
    for a, b in edges:
        near[a].append(b)
        near[b].append(a)
    parent = [0] * (n + 1)
    order = [1]
    for v in order:
        for u in near[v]:
            if u != parent[v]:
                parent[u] = v
                order.append(u)
    incoming = [[] for _ in range(n + 1)]
    for v in order[:0:-1]:
        held = top = 0
        for gap, peak, keep, child in sorted(incoming[v]):
            if held + peak > top:
                top = held + peak
            held += keep
        top = max(top, held + w[v - 1])
        incoming[parent[v]].append((g[v - 1] - top, top, g[v - 1], v))
    best, part = 10**18, 0
    for v in order:
        items = sorted(incoming[v])
        k = len(items)
        before = [0] * (k + 1)
        held = 0
        starts = []
        for i, (gap, peak, keep, child) in enumerate(items):
            starts.append(held + peak)
            before[i + 1] = max(before[i], held + peak)
            held += keep
        after = [0] * (k + 1)
        for i in range(k - 1, -1, -1):
            after[i] = max(after[i + 1], starts[i])
        whole = max(before[k], held + w[v - 1])
        if whole < best or (whole == best and v < part):
            best, part = whole, v
        for i, (gap, peak, keep, child) in enumerate(items):  # viz: root
            if child != parent[v]:
                value = max(before[i], after[i + 1] - keep, held - keep + w[v - 1])
                incoming[child].append((g[v - 1] - value, value, g[v - 1], v))
    return best, part


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    rest = data[2 * n + 1:]
    print(*best_last_part(n, data[1:2 * n + 1:2], data[2:2 * n + 2:2], list(zip(rest[::2], rest[1::2]))))


main()
