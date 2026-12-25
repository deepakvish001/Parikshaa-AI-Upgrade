import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
edges = set()


def add(a, b):
    if a != b and (b, a) not in edges:
        edges.add((a, b))


keep = False
if kind == "tree":
    for v in range(1, n):
        add(rng.randrange(v), v)
elif kind == "path":
    for v in range(1, n):
        add(v - 1, v)
elif kind == "star":
    for v in range(1, n):
        add(0, v)
elif kind == "cycle":
    for v in range(1, n):
        add(v - 1, v)
    if n > 2:
        add(n - 1, 0)
elif kind == "dense":
    for v in range(1, n):
        add(rng.randrange(v), v)
    want = min(m, n * (n - 1) // 2)
    while len(edges) < want:
        add(rng.randrange(n), rng.randrange(n))
elif kind in ("rings", "flower"):
    used = 1
    while used < n:
        size = min(rng.randint(1, 4) if n <= 100 else 2, n - used)
        joint = 0 if kind == "flower" else rng.choice([used - 1, rng.randrange(used)])
        ring = [joint] + list(range(used, used + size))
        for i in range(1, len(ring)):
            add(ring[i - 1], ring[i])
        if len(ring) > 2:
            add(ring[-1], ring[0])
        used += size
elif kind == "ladder":
    half = n // 2
    for i in range(half):
        if i:
            add(i - 1, i)
            add(half + i - 1, half + i)
        if i == 0 or i == half - 1 or rng.random() < 0.1:
            add(i, half + i)
    if n % 2:
        add(n - 1, 0)
elif kind == "startleaf":
    keep = True
    add(0, 1)
    for v in range(2, n):
        add(rng.randrange(1, v), v)
    while len(edges) < min(m, (n - 1) * (n - 2) // 2 + 1):
        add(rng.randrange(1, n), rng.randrange(1, n))
else:
    raise SystemExit("unknown kind")

label = list(range(1, n + 1))
if not keep:
    rng.shuffle(label)
lines = [(label[a], label[b]) if rng.random() < 0.5 else (label[b], label[a]) for a, b in sorted(edges)]
rng.shuffle(lines)
print(n, len(lines))
for a, b in lines:
    print(a, b)
