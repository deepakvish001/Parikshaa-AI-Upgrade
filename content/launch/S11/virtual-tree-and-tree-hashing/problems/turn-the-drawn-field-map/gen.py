import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def parents(n, kind="random"):
    # parent of node 2..n (node 1 is the root), every parent smaller than its child
    if kind == "path":
        return list(range(1, n))
    if kind == "star":
        return [1] * (n - 1)
    if kind == "binary":
        return [i // 2 for i in range(2, n + 1)]
    if kind == "deep":
        return [rng.randint(max(1, i - 3), i - 1) for i in range(2, n + 1)]
    return [rng.randint(1, i - 1) for i in range(2, n + 1)]


def grow(n, kind):
    # neighbour lists of a tree on 0..n-1, each list a random circle
    if kind == "two" and n > 1:
        half = n // 2
        links = [(rng.randrange(i), i) for i in range(1, half)]
        links += [(a + half, b + half) for a, b in links]
        if half:
            links.append((0, half))
        links += [(rng.randrange(i), i) for i in range(2 * half, n)]
    elif kind == "cater":
        half = max(1, n // 2)
        links = [(i - 1 if i < half else rng.randrange(half), i) for i in range(1, n)]
    elif kind == "hub":
        # a centre with many short arms of length one, two or a small fork
        links, at = [], 1
        while at < n:
            size = min(rng.randint(1, 3), n - at)
            links.append((0, at))
            if size == 2:
                links.append((at, at + 1))
            if size == 3:
                links += [(at, at + 1), (at, at + 2)]
            at += size
    else:
        links = [(p - 1, i + 1) for i, p in enumerate(parents(n, kind))]
    adj = [[] for _ in range(n)]
    for a, b in links:
        adj[a].append(b)
        adj[b].append(a)
    for row in adj:
        rng.shuffle(row)
    return adj


def redraw(adj, change):
    n = len(adj)
    rows = [row[:] for row in adj]
    if change == "mirror":
        rows = [row[::-1] for row in rows]
    elif change == "swap":
        wide = [v for v in range(n) if len(rows[v]) >= 3]
        if wide:
            v = rng.choice(wide)
            i, j = rng.sample(range(len(rows[v])), 2)
            rows[v][i], rows[v][j] = rows[v][j], rows[v][i]
    lab = list(range(n))
    rng.shuffle(lab)
    out = [None] * n
    for v in range(n):
        row = [lab[u] + 1 for u in rows[v]]
        turn = rng.randrange(len(row)) if row else 0
        out[lab[v]] = row[turn:] + row[:turn]
    return out


t, n, kind, change = A[1], A[2], A[3], A[4]
print(t)
for case in range(t):
    size = n if t == 1 else rng.randint(1, n) if case % 2 else n
    first = grow(size, kind)
    what = rng.choice(["same", "mirror", "swap", "other"]) if change == "mix" else change
    second = redraw(grow(size, kind) if what == "other" else first, what)
    print(size)
    for row in redraw(first, "same") + second:
        print(len(row), *row)
