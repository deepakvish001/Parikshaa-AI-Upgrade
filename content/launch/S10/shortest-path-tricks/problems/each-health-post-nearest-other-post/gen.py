import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def edges(n, m, connected=False, directed=False):
    # m different edges on nodes 1..n, no self loops
    seen, out = set(), []
    if connected:
        p = list(range(1, n + 1))
        rng.shuffle(p)
        for i in range(1, n):
            u, v = p[i], p[rng.randint(0, i - 1)]
            seen.add((u, v) if directed else (min(u, v), max(u, v)))
            out.append((u, v))
    top = n * (n - 1) if directed else n * (n - 1) // 2
    m = min(m, top)
    while len(out) < m:
        u, v = rng.randint(1, n), rng.randint(1, n)
        key = (u, v) if directed else (min(u, v), max(u, v))
        if u == v or key in seen:
            continue
        seen.add(key)
        out.append((u, v))
    rng.shuffle(out)
    return out


kind = A[1]
n = A[2]
m = A[3]
k = A[4]
top = A[5]
rows = []
posts = None
if kind in ("random", "unit", "cut", "all", "two"):
    e = edges(n, m, kind != "cut" and m >= n - 1)
    rows = [(u, v, 1 if kind == "unit" else rng.randint(1, top)) for u, v in e]
    k = n if kind == "all" else 2 if kind == "two" else max(2, min(k, n))
elif kind == "comb":
    # every post hangs on a long road from one end of a long line
    line_end = n - k
    rows = [(i, i + 1, 1) for i in range(1, line_end)]
    rows += [(1, line_end + i, top) for i in range(1, k + 1)]
    posts = list(range(line_end + 1, n + 1))
elif kind == "path":
    rows = [(i, i + 1, rng.randint(1, top)) for i in range(1, n)]
elif kind == "ends":
    # two posts at the two ends of the longest line
    rows = [(i, i + 1, top) for i in range(1, n)]
    posts = [n, 1]
    k = 2
elif kind == "star":
    rows = [(1, i, rng.randint(1, top)) for i in range(2, n + 1)]
    posts = list(range(2, 2 + k))
elif kind == "clusters":
    # many small separate groups, most with a single post
    posts = []
    i = 1
    while i <= n:
        size = min(rng.randint(1, 5), n - i + 1)
        rows += [(j, j + 1, rng.randint(1, top)) for j in range(i, i + size - 1)]
        posts.append(i)
        if size > 2 and rng.random() < 0.4:
            posts.append(i + size - 1)
        i += size
    if len(posts) < 2:
        posts = [1, n]
    k = len(posts)
if posts is None:
    posts = rng.sample(range(1, n + 1), max(2, min(k, n)))
k = len(posts)
rng.shuffle(rows)
print(n, len(rows), k)
print(*posts)
for r in rows:
    print(*r)
