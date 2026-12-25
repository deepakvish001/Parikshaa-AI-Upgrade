import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
label = list(range(1, n + 1))
rng.shuffle(label)
if kind.startswith("path") or kind == "early":
    par = [None] + list(range(n - 1))
elif kind.startswith("star"):
    par = [None] + [0] * (n - 1)
else:
    par = [None] + [rng.randrange(i) for i in range(1, n)]
links = [(par[i], i) for i in range(1, n)]
have = set(links)
def above(x):
    out = []
    while x:
        x = par[x]
        out.append(x)
    return out
mode = kind.split("-")[-1]
extra = None
front = []
if mode == "root":
    extra = (rng.randrange(1, n), 0)
elif mode == "loop" or kind == "early":
    v = rng.randrange(1, n) if n > 2 else 1
    if kind == "early":
        v = 1
        u = min(n - 1, 4)
    else:
        below = [x for x in range(n) if x != v and v in above(x)] if n <= 200 else [x for x in (rng.randrange(v, n) for _ in range(50)) if x != v and v in above(x)]
        u = rng.choice(below) if below else None
    if u is not None and u != v:
        extra = (u, v)
if extra is None:
    while True:
        u = rng.randrange(n)
        v = rng.randrange(n)
        if u != v and (u, v) not in have:
            extra = (u, v)
            break
links.append(extra)
rng.shuffle(links)
if kind == "early":
    loop = {(i, i + 1) for i in range(1, u)} | {extra, (0, 1)}
    links.sort(key=lambda e: e not in loop)
print(n)
for u, v in links:
    print(label[u], label[v])
