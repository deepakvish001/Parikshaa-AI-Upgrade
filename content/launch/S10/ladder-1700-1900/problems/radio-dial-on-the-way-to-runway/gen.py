import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n = A[1], A[2]
up, down = rng.choice([0, 1, 2, 7, 100]), rng.choice([0, 1, 3, 100])
top = rng.choice([3, 10, 10**6])
big = rng.choice([1, 5, 50, 10**9])
s = rng.randint(1, top)
es = []
def add(u, v, t=None, f=None):
    es.append((u, v, rng.randint(0, big) if t is None else t, rng.randint(1, top) if f is None else f))
if kind == "hub" and n >= 3:
    top = 10**6
    half = min(14999, 10**6 // 4)
    if n <= 10:
        half = 5
    mid = 2
    for i in range(half):
        add(1, mid, rng.randint(0, 9), 10 + 3 * i)
    for i in range(half):
        add(mid, 3, rng.randint(0, 9), 11 + 3 * i)
    for i in range(3, n):
        add(i, i + 1, 1, 10)
elif kind in ("path", "long"):
    if kind == "long":
        big, up, down, top = 10**9, 100, 100, 10**6
    for i in range(1, n):
        add(i, i + 1)
elif kind == "cut":
    for i in range(1, max(1, n - 1)):
        add(i, i + 1)
else:
    for i in range(2, n + 1):
        add(rng.randint(1, i - 1), i)
    extra = rng.randint(0, n if kind != "dense" else 2 * n)
    for _ in range(extra):
        if n > 1 and len(es) < 30000:
            add(*rng.sample(range(1, n + 1), 2))
es = es[:30000]
print(n, len(es), s, up, down)
for u, v, t, f in es:
    if rng.random() < 0.5:
        u, v = v, u
    print(u, v, t, f)
