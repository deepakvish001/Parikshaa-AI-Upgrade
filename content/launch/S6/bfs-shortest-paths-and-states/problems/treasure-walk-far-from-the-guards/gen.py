import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: seed r c s kind. Kinds: random, sparse, open. The rest search for a fort, and set s
# themselves: exact (torch just long enough), short (torch one step short), greedy (keeping only the
# safest way into each square fails), ends (a guard near the finish), walls (hearing through walls).
import heapq


def around(r, c, u):
    i, j = divmod(u, c)
    if i > 0:
        yield u - c
    if i < r - 1:
        yield u + c
    if j > 0:
        yield u - 1
    if j < c - 1:
        yield u + 1


def gaps(g, r, c, through):
    out = [-1] * (r * c)
    todo = [u for u in range(r * c) if g[u] == "G"]
    for u in todo:
        out[u] = 0
    for u in todo:
        for v in around(r, c, u):
            if out[v] < 0 and (through or g[v] != "#"):
                out[v] = out[u] + 1
                todo.append(v)
    return out


def steps(g, r, c, gap, low):
    if gap[0] < low:
        return -1
    d = [-1] * (r * c)
    d[0] = 0
    todo = [0]
    for u in todo:
        for v in around(r, c, u):
            if d[v] < 0 and g[v] != "#" and gap[v] >= low:
                d[v] = d[u] + 1
                todo.append(v)
    return d[-1]


def best(g, r, c, gap, s):
    low = -1
    while low < r + c and 0 <= steps(g, r, c, gap, low + 1) <= s:
        low += 1
    return low


def safest_first(g, r, c, gap, s):
    seen = set()
    heap = [(-gap[0], 0, 0)]
    while heap:
        m, d, u = heapq.heappop(heap)
        if u in seen:
            continue
        seen.add(u)
        if u == r * c - 1:
            return -m
        if d < s:
            for v in around(r, c, u):
                if v not in seen and g[v] != "#":
                    heapq.heappush(heap, (max(m, -gap[v]), d + 1, v))
    return -1


def search(r, c, kind):
    while True:
        wall = 0.04 if kind in ("exact", "short") else 0.25
        g = ["#" if rng.random() < wall else "." for _ in range(r * c)]
        posts = 1 if kind == "ends" else rng.randint(2, 6)
        for _ in range(posts):
            g[rng.randrange(r * c)] = "G"
        if kind == "ends":
            g = ["."] * (r * c)
            g[r * c - 3] = "G"
        if g[0] == "#":
            g[0] = "."
        if g[-1] == "#":
            g[-1] = "."
        if "G" not in g:
            continue
        gap = gaps(g, r, c, True)
        top = best(g, r, c, gap, r * c)
        if top < 1:
            continue
        need = steps(g, r, c, gap, top)
        if kind == "ends":
            return g, need + 5
        if kind in ("exact", "short"):
            if need > steps(g, r, c, gap, 0):
                return g, need if kind == "exact" else need - 1
        elif kind == "greedy":
            for s in (need - 1, need + 1, steps(g, r, c, gap, max(1, top // 2))):
                if s > 0 and safest_first(g, r, c, gap, s) != best(g, r, c, gap, s):
                    return g, s
        else:
            other = gaps(g, r, c, False)
            if best(g, r, c, other, r * c) != top:
                return g, r * c


r, c, s, kind = A[1], A[2], A[3], A[4]
if kind in ("exact", "short", "greedy", "ends", "walls"):
    flat, s = search(r, c, kind)
    g = [flat[i * c : (i + 1) * c] for i in range(r)]
elif kind == "open":
    g = [["."] * c for _ in range(r)]
    g[0][c - 1] = "G"
else:
    wall = 0.25 if kind == "random" else 0.1
    g = [["#" if rng.random() < wall else "." for _ in range(c)] for _ in range(r)]
    posts = rng.randint(1, max(1, r * c // 12)) if kind == "random" else 3
    for _ in range(posts):
        g[rng.randrange(r)][rng.randrange(c)] = "G"
    if g[0][0] == "#":
        g[0][0] = "."
    if g[r - 1][c - 1] == "#":
        g[r - 1][c - 1] = "."
if not any("G" in row for row in g):
    g[0][0] = "G"
print(r, c, s)
for row in g:
    print("".join(row))
