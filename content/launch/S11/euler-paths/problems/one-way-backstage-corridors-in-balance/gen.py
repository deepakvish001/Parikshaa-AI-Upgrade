import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
es = []
def add(a, b):
    es.append((a, b) if rng.random() < 0.5 else (b, a))
if kind == "random":
    for _ in range(m):
        a, b = rng.sample(range(1, n + 1), 2)
        add(a, b)
elif kind == "star":
    hub = rng.randint(1, n)
    others = [i for i in range(1, n + 1) if i != hub]
    for i in range(m):
        add(hub, others[i % len(others)])
elif kind == "path":
    for i in range(1, n):
        add(i, i + 1)
elif kind == "twohubs":
    for _ in range(m):
        add(1, 2)
elif kind == "petals":
    hub = 1
    i = 2
    while i + 1 <= n and len(es) + 3 <= m:
        add(hub, i)
        add(i, i + 1)
        add(i + 1, hub)
        i += 2
elif kind == "clique":
    for a in range(1, n + 1):
        for b in range(a + 1, n + 1):
            if len(es) < m:
                add(a, b)
elif kind == "spokes":
    half = (n - 1) // 2
    for i in range(half):
        add(1, i + 2)
        add(i + 2, i + 2 + half)
if not es:
    add(1, 2)
rng.shuffle(es)
es = es[:m]
print(n, len(es))
for a, b in es:
    print(a, b)
