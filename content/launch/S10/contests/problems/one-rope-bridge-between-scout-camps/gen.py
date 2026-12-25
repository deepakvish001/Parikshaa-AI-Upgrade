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


n, q, kind = A[1], A[2], A[3]
edges_out = set()
def add(a, b):
    if a != b and (b, a) not in edges_out:
        edges_out.add((a, b))
if kind == "path":
    for i in range(1, n):
        add(i, i + 1)
elif kind == "star":
    for i in range(2, n + 1):
        add(1, i)
elif kind == "cycle":
    for i in range(1, n):
        add(i, i + 1)
    if n > 2:
        add(n, 1)
elif kind in ("rings", "beads"):
    used = 1
    last = 1
    while used < n:
        k = min(n - used, 2 if kind == "beads" else rng.randint(1, 4))
        ring = [last if kind == "beads" else rng.randint(1, used)] + list(range(used + 1, used + k + 1))
        for i in range(len(ring) - 1):
            add(ring[i], ring[i + 1])
        if len(ring) > 2:
            add(ring[-1], ring[0])
        used += k
        last = used
elif kind == "ends":
    third = n // 3
    for i in range(2, third + 1):
        add(1, i)
    chain = [1] + list(range(third + 1, 2 * third + 1))
    for i in range(len(chain) - 1):
        add(chain[i], chain[i + 1])
    for i in range(2 * third + 1, n + 1):
        add(chain[-1], i)
else:
    for i, p in enumerate(parents(n, "random" if kind == "dense" else kind)):
        add(p, i + 2)
    extra = n if kind == "dense" else rng.randint(0, max(1, n // 3))
    for _ in range(extra):
        if len(edges_out) < n * (n - 1) // 2 and len(edges_out) < 40000:
            add(rng.randint(1, n), rng.randint(1, n))
names = list(range(1, n + 1))
if A[0] % 3:
    rng.shuffle(names)
trails = sorted(edges_out)
rng.shuffle(trails)
print(n, len(trails), q)
for a, b in trails:
    print(names[a - 1], names[b - 1])
for _ in range(q):
    if kind == "ends" and rng.random() < 0.8:
        third = n // 3
        s, t = rng.randint(2, third), rng.randint(2 * third + 1, n)
    elif kind in ("path", "beads") and rng.random() < 0.6:
        edge = max(1, n // 10)
        s, t = rng.randint(1, edge), rng.randint(n - edge + 1, n)
        if s == t:
            s, t = 1, n
    else:
        s, t = rng.sample(range(1, n + 1), 2)
    if rng.random() < 0.5:
        s, t = t, s
    print(names[s - 1], names[t - 1])
