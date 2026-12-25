import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], max(A[2], "a")
edge = set()
def add(a, b):
    if a != b and (b, a) not in edge:
        edge.add((a, b))
big = n > 1000
if kind in ("path", "tail_loop", "late"):
    for v in range(2, n + 1):
        add(v - 1, v)
    if kind == "tail_loop" and n >= 3:
        add(n - 2, n)
else:
    for v in range(2, n + 1):
        add(rng.randint(1, v - 1), v)
    if kind in ("random", "never"):
        for _ in range(rng.randint(1, n)):
            a, b = rng.randint(1, n), rng.randint(1, n)
            if len(edge) < 40000:
                add(a, b)
    if kind == "loop" and n >= 3:
        for _ in range(2):
            a, b = rng.sample(range(1, n + 1), 2)
            if len(edge) < 40000:
                add(a, b)
s = 1 if kind in ("path", "tail_loop", "late") else rng.randint(1, n)
if kind == "late":
    E = 10**6 if big else 4 * n
    k = min(20000, max(1, n))
    start = [i * (E // (k + 1)) for i in range(k)]
    gate = [n] * (k - 1) + [2]
else:
    top = 10**6 if big else 3 * n
    k = rng.randint(1, min(20000, max(2, n)))
    start = [0] + sorted(rng.sample(range(1, (10**6 if big else 3 * n) + 1), k - 1))
    if big:
        start = [0] + sorted(rng.sample(range(1, 2 * n), k - 1))
    gate = [rng.randint(1, n) for _ in range(k)]
    E = rng.randint(n, top) if big else rng.randint(0, top)
    if kind == "never":
        E = rng.randint(0, 2)
if kind == "path" and big:
    E = 10**6
    gate = [n] * (k - 1) + [rng.randint(1, n)]
    start = [0] + sorted(rng.sample(range(1, n - 2), k - 1))
    start[-1] = 900001 if k > 1 else 0
if kind == "tail_loop" and big:
    E = 10**6
    k = 20000
    start = [i * 3 for i in range(k)]
    gate = [n if 3 * i + 2 < n - 2 else rng.choice([n - 1, n]) for i in range(k)]
    gate = [n] * (k - 1) + [1]
    start[-1] = 999000
print(n, len(edge), len(start), s, E)
for a, b in edge:
    print(a, b)
for t, g in zip(start, gate):
    print(t, g)
