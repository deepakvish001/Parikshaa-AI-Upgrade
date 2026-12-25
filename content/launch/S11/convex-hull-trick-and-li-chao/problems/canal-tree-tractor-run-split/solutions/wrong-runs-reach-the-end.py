import sys


def desilt_cost(n, parent, w, s, g):
    # Return the smallest total cost.
    xs = sorted(set(w[1:n + 1]))
    size = len(xs)
    where = {x: k for k, x in enumerate(xs)}
    left, right, slope, base, lazy = [0], [0], [0], [0], [0]

    def create(m, b):
        left.append(0)
        right.append(0)
        slope.append(m)
        base.append(b)
        lazy.append(0)
        return len(base) - 1

    def add(node, value):
        if node:
            base[node] += value
            lazy[node] += value

    def push(node):
        if lazy[node]:
            add(left[node], lazy[node])
            add(right[node], lazy[node])
            lazy[node] = 0

    def insert(node, lo, hi, m, b):
        if not node:
            return create(m, b)
        push(node)
        mid = (lo + hi) // 2
        if m * xs[mid] + b < slope[node] * xs[mid] + base[node]:
            m, slope[node] = slope[node], m
            b, base[node] = base[node], b
        if lo < hi:
            if m * xs[lo] + b < slope[node] * xs[lo] + base[node]:
                left[node] = insert(left[node], lo, mid, m, b)
            elif m * xs[hi] + b < slope[node] * xs[hi] + base[node]:
                right[node] = insert(right[node], mid + 1, hi, m, b)
        return node

    def merge(a, c, lo, hi):
        if not a or not c:
            return a or c
        push(a)
        push(c)
        if lo < hi:
            mid = (lo + hi) // 2
            left[a] = merge(left[a], left[c], lo, mid)
            right[a] = merge(right[a], right[c], mid + 1, hi)
        return insert(a, lo, hi, slope[c], base[c])

    below = [0] * (n + 1)
    root = [0] * (n + 1)
    dp = [0] * (n + 1)
    kids = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        kids[parent[i]].append(i)
        
    for v in range(n, 0, -1):
        tree = 0
        for c in kids[v]:
            add(root[c], below[v] - dp[c])
            tree = merge(tree, root[c], 0, size - 1)
        if not kids[v]:
            tree = insert(tree, 0, size - 1, s[v], g[v] + below[v])
        x, at = w[v], where[w[v]]
        node, lo, hi = tree, 0, size - 1
        cheapest = 10**18
        while node:
            push(node)
            value = slope[node] * x + base[node]
            if value < cheapest:
                cheapest = value
            if lo == hi:
                break
            mid = (lo + hi) // 2
            if at <= mid:
                node, hi = left[node], mid
            else:
                node, lo = right[node], mid + 1
        root[v] = tree
        dp[v] = cheapest  # viz: junction
        if v > 1:
            below[parent[v]] += dp[v]
    return dp[1]


def main():
    d = [int(v) for v in sys.stdin.read().split()]
    n = d[0]
    parent = [0, 0] + d[1:n]
    w = [0] + d[n:2 * n]
    s = [0] + d[2 * n:3 * n]
    g = [0] + d[3 * n:4 * n]
    print(desilt_cost(n, parent, w, s, g))


main()
