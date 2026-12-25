import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, m, d = A[1], A[2], A[3], A[4]
base = [rng.randint(0, 3) * d if kind in ("grid", "full") else rng.randint(-3, 3) for _ in range(n + 1)]
if kind == "wide":
    base = [rng.randint(0, 3) * d + rng.randint(0, 1) for _ in range(n + 1)]
if kind == "same":
    base = [0] * (n + 1)
notes = []
if kind in ("chain", "star"):
    for i in range(1, m + 1):
        a = i % (n - 1) + 1 if n > 1 else 1
        b = min(n, a + 1) if kind == "chain" else 1
        if kind == "chain":
            notes.append((b, a, d))
        else:
            notes.append((b, a + 1 if a + 1 <= n else a, d if a % 2 else -d))
elif kind == "line":
    for i in range(1, m + 1):
        a = min(i, n)
        notes.append((min(a + 1, n), a, 10**9 if a < n else 0))
elif kind == "halves":
    order = list(range(1, n + 1))
    step = 1
    while step < n and len(notes) < m:
        for s in range(0, n - step, 2 * step):
            if len(notes) < m:
                notes.append((order[s], order[s + step], rng.choice((0, d, -d))))
        step *= 2
else:
    for i in range(m):
        u, v = rng.randint(1, n), rng.randint(1, n)
        if kind == "full" and i < n - 1:
            u, v = i + 2, rng.randint(1, i + 1)
        if kind == "chaos":
            w = rng.randint(-3, 3)
        else:
            w = base[u] - base[v]
            if rng.random() < 0.1:
                w += rng.choice((-1, 1, d))
        w = max(-10**9, min(10**9, w))
        notes.append((u, v, w))
while len(notes) < m:
    u, v = rng.randint(1, n), rng.randint(1, n)
    notes.append((u, v, rng.choice((0, d, -d))))
print(n, len(notes), d)
for u, v, w in notes:
    print(u, v, w)
