import sys


FAR = 10 ** 18
NOTHING = (0, -FAR, FAR)


def join(f, g):
    # first f, then g; each is (a, lo, hi)
    a, lo, hi = g
    low = f[1] + a
    high = f[2] + a
    return (f[0] + a, lo if low < lo else hi if low > hi else low, lo if high < lo else hi if high > hi else high)


def answer_trips(n, a, h, roads, ops):
    # a[w], h[w] for yards 1..n, roads holds (u, v), ops holds (kind, p, r, s). Return the answers of kind 2.
    near = [[] for _ in range(n + 1)]
    for u, v in roads:
        near[u].append(v)
        near[v].append(u)
    parent = [0] * (n + 1)
    depth = [0] * (n + 1)
    order = [1]
    for w in order:
        for z in near[w]:
            if z != parent[w]:
                parent[z] = w
                depth[z] = depth[w] + 1
                order.append(z)
    size = [1] * (n + 1)
    heavy = [0] * (n + 1)
    for w in reversed(order[1:]):
        p = parent[w]
        size[p] += size[w]
        if not heavy[p] or size[w] > size[heavy[p]]:
            heavy[p] = w
    head = [0] * (n + 1)
    pos = [0] * (n + 1)
    used = 0
    for w in order:
        if w == 1 or heavy[parent[w]] != w:
            z = w
            while z:
                head[z] = w
                pos[z] = used
                used += 1
                z = heavy[z]
    base = 1
    while base < n:
        base *= 2
    down = [NOTHING] * (2 * base)
    up = [NOTHING] * (2 * base)
    for w in range(1, n + 1):
        down[base + pos[w]] = up[base + pos[w]] = (a[w], -FAR, h[w])
    for i in range(base - 1, 0, -1):
        down[i] = join(down[2 * i], down[2 * i + 1])
        up[i] = join(up[2 * i + 1], up[2 * i])

    def stretch(left, right, backwards):
        first = last = NOTHING
        left += base
        right += base + 1
        tree = up if backwards else down
        lefts, rights = [], []
        while left < right:
            if left & 1:
                lefts.append(left)
                left += 1
            if right & 1:
                right -= 1
                rights.append(right)
            left >>= 1
            right >>= 1
        nodes = lefts + rights[::-1]
        if backwards:
            nodes.reverse()
        for i in nodes:
            first = join(first, tree[i])
        return first

    answers = []
    for kind, p, r, s in ops:
        if kind == 1:
            i = base + pos[p]
            down[i] = up[i] = (r, -FAR, s)
            i >>= 1
            while i:
                down[i] = join(down[2 * i], down[2 * i + 1])
                up[i] = join(up[2 * i + 1], up[2 * i])  # viz: change
                i >>= 1
            continue
        u, v = p, r
        first = last = NOTHING
        while head[u] != head[v]:
            if depth[head[u]] >= depth[head[v]]:
                first = join(first, stretch(pos[head[u]], pos[u], True))
                u = parent[head[u]]
            else:
                last = join(stretch(pos[head[v]], pos[v], False), last)
                v = parent[head[v]]
        if depth[u] >= depth[v]:
            first = join(first, stretch(pos[v], pos[u], True))
        else:
            first = join(first, stretch(pos[u], pos[v], False))
        add, lo, hi = join(first, last)
        answers.append(-1 if hi < s else 0 if lo >= s else max(0, s - add))  # viz: trip
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    a = [0] + data[2:2 + n]
    h = [0] + data[2 + n:2 + 2 * n]
    at = 2 + 2 * n
    roads = []
    for _ in range(n - 1):
        roads.append((data[at], data[at + 1]))
        at += 2
    ops = [tuple(data[at + 4 * j:at + 4 * j + 4]) for j in range(q)]
    for x in answer_trips(n, a, h, roads, ops):
        print(x)


main()
