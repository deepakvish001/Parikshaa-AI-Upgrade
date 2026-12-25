import sys


def thread_steps(n, order, a, b):
    # order is the list of tokens as they arrive. Return one answer per pair (a[j], b[j]).
    by_value = sorted(range(n), key=order.__getitem__)
    before = [-1] * n
    after = [-1] * n
    for i in range(1, n):
        low, high = by_value[i - 1], by_value[i]
        after[low] = high
        before[high] = low
    parent = [0] * n
    for i in range(n - 1, 0, -1):
        low, high = before[i], after[i]
        parent[i] = max(low, high)
        if low >= 0:
            after[low] = high
        if high >= 0:
            before[high] = low
    depth = [0] * n
    for i in range(1, n):
        depth[i] = depth[parent[i]] + 1  # viz: pin
    up = [parent]
    for level in range(1, 16):
        half = up[level - 1]
        up.append([half[v] for v in half])
    place = {token: i for i, token in enumerate(order)}
    result = []
    for j in range(len(a)):
        u, v = place[a[j]], place[b[j]]
        total = depth[u] + depth[v]
        if depth[u] < depth[v]:
            u, v = v, u
        gap = depth[u] - depth[v]
        for level in range(16):
            if gap >> level & 1:
                u = up[level][u]
        if u != v:
            for level in range(15, -1, -1):
                if up[level][u] != up[level][v]:
                    u, v = up[level][u], up[level][v]
            u = parent[u]
        result.append(total - 2 * depth[u])  # viz: ask
    return result


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    order = [int(x) for x in data[2:2 + n]]
    a = [int(x) for x in data[2 + n::2]]
    b = [int(x) for x in data[3 + n::2]]
    for steps in thread_steps(n, order, a, b):
        print(steps)


main()
