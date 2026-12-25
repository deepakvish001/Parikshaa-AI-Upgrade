import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, q, kind, top = A[1], A[2], A[3], A[4], A[5]
B = 3 if n <= 12 else 1000000
def value():
    return rng.randint(-B, B)
b = [value() for _ in range(n)]
es = []
def link(u, v, w):
    if u != v:
        es.append((u, v, w))
names = perm(n)
if kind == "random":
    for _ in range(m):
        link(rng.randint(1, n), rng.randint(1, n), rng.randint(1, top))
elif kind == "tree":
    for i in range(1, n):
        link(names[i], names[rng.randrange(i)], rng.randint(1, top))
elif kind == "flat":
    for i in range(1, n):
        link(names[i], names[rng.randrange(i)], rng.choice([1, 2]))
elif kind == "chain":
    for i in range(1, n):
        link(names[i - 1], names[i], i)
    b = [rng.randint(-B, 0) for _ in range(n)]
    b[names[n - 1] - 1] = B
    for i in range(n // 2, n, max(1, n // 7)):
        b[names[i] - 1] = B
elif kind == "rich":
    b = [B if rng.random() < 0.9 else -B for _ in range(n)]
    for i in range(1, n):
        link(names[i], names[rng.randrange(i)], rng.randint(1, top))
elif kind == "poor":
    b = [-B] * n
    b[names[n - 1] - 1] = B
    for i in range(1, n):
        link(names[i - 1], names[i], i)
elif kind == "comb":
    b = [-1] * n
    hub = names[0]
    b[hub - 1] = min(B, n)
    for i in range(1, n):
        link(hub, names[i], i)
es = es[:20000 if n > 12 else max(m, n)]
rng.shuffle(es)
asks = []
for _ in range(q):
    a = rng.randint(1, n)
    c = a if rng.random() < 0.15 else rng.randint(1, n)
    if kind in ("chain", "poor") and rng.random() < 0.5:
        a, c = names[rng.randrange(max(1, n // 4))], names[rng.randrange(max(1, n // 4))]
    asks.append((a, c))
print(n, len(es), q)
print(*b)
for e in es:
    print(*e)
for s in asks:
    print(*s)
