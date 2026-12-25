import sys


def suspects(n, a, b, d):
    # Report j (0-based) is a[j], b[j], d[j]. Return the 1-based numbers of the suspects in order.
    m = len(a)
    near = [[] for _ in range(n + 1)]
    for e in range(m):
        near[a[e]].append(e)
        if a[e] != b[e]:
            near[b[e]].append(e)
    height = [0] * (n + 1)
    depth = [-1] * (n + 1)
    above = [-1] * (n + 1)
    pointer = [0] * (n + 1)
    is_tree = [False] * m
    order = []
    for root in range(1, n + 1):
        if depth[root] >= 0:
            continue
        depth[root] = 0
        order.append(root)
        stack = [root]
        while stack:
            u = stack[-1]
            if pointer[u] == len(near[u]):
                stack.pop()
                continue
            e = near[u][pointer[u]]
            pointer[u] += 1
            v = a[e] + b[e] - u
            if depth[v] < 0:
                depth[v] = depth[u] + 1
                height[v] = height[u] + (d[e] if a[e] == u else -d[e])
                above[v] = e
                is_tree[e] = True
                order.append(v)
                stack.append(v)
    wrong = [0] * (n + 1)
    right = [0] * (n + 1)
    shifts = set()
    bad = []
    for e in range(m):
        if is_tree[e]:
            continue
        x, y = a[e], b[e]
        error = d[e] - (height[y] - height[x])  # viz: test
        low, high = (x, y) if depth[x] >= depth[y] else (y, x)
        where = right
        if error:
            bad.append(e)
            shifts.add(error if y == low else -error)
            where = wrong
        where[low] += 1
        where[high] -= 1
    if not bad:
        return list(range(1, m + 1))
    found = []
    if len(bad) == 1:
        found.append(bad[0] + 1)
    for v in reversed(order):
        e = above[v]
        if e < 0:
            continue
        parent = a[e] + b[e] - v
        wrong[parent] += wrong[v]
        right[parent] += right[v]
        if wrong[v] == len(bad) and right[v] == 0 and len(shifts) == 1:  # viz: cover
            found.append(e + 1)
    found.sort()
    return found


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    found = suspects(data[0], data[2::3], data[3::3], data[4::3])
    print(len(found))
    if found:
        print(*found)


main()
