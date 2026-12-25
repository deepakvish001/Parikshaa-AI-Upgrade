import sys


def district_ropeways(n, parent, ropeways, queries):
    # parent[v] for v = 2..n. Return one count for every query (x, y).
    children = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        children[parent[v]].append(v)
    tin = [0] * (n + 1)
    order = []
    stack = [1]
    while stack:
        u = stack.pop()
        order.append(u)
        tin[u] = len(order)
        stack.extend(children[u])
    size = [1] * (n + 1)
    for u in reversed(order):
        if u > 1:
            size[parent[u]] += size[u]
    points = [[] for _ in range(n + 1)]
    for a, b in ropeways:
        points[min(tin[a], tin[b])].append(max(tin[a], tin[b]))
    events = [[] for _ in range(n + 1)]
    for j, (x, y) in enumerate(queries):
        xl, xr = tin[x], tin[x] + size[x] - 1
        yl, yr = tin[y], tin[y] + size[y] - 1
        first, second = [(xl, xr)], (yl, yr)
        if xl <= yl and yr <= xr:
            first = [(xl, yl - 1), (yr + 1, xr)]
        elif yl <= xl and xr <= yr:
            first, second = [(yl, xl - 1), (xr + 1, yr)], (xl, xr)
        if first[0][0] > second[0]:
            first, second = [second], first[0]
        for lo, hi in first:
            if lo <= hi:
                events[hi].append((j, 1, second))
                events[lo - 1].append((j, -1, second))
    tree = [0] * (n + 1)

    def below(i):
        total = 0
        while i:
            total += tree[i]
            i &= i - 1
        return total

    answer = [0] * len(queries)
    for row in range(n + 1):
        for other in points[row]:
            i = other
            while i <= n:
                tree[i] += 1
                i += i & -i
        for j, sign, (lo, hi) in events[row]:
            answer[j] += sign * (below(hi) - below(lo - 1))  # viz: corner
    return answer


def main():
    data = sys.stdin.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    parent = [0, 0] + [int(v) for v in data[3:n + 2]]
    it = iter([int(v) for v in data[n + 2:]])
    pairs = list(zip(it, it))
    print("\n".join(map(str, district_ropeways(n, parent, pairs[:m], pairs[m:]))))


main()
