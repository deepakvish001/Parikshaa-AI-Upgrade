import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
reqs = []
if kind in ("small", "dense"):
    top = 4 * n if kind == "small" else 8
    for _ in range(n):
        s = rng.randint(0, top)
        reqs.append((s, s + rng.randint(1, 8 if kind == "small" else 4)))
elif kind == "touch":
    for _ in range(n):
        s = 5 * rng.randint(0, max(2, n // 2))
        reqs.append((s, s + 5 * rng.randint(1, 2)))
elif kind == "disjoint":
    w = 10**9 // (n + 1)
    reqs = [(i * w, i * w + rng.randint(1, w)) for i in range(n)]
    rng.shuffle(reqs)
elif kind == "layers":
    w = 10**9 // (n + 1)
    half = n // 2
    base = [(i * w, i * w + w) for i in range(half)]
    reqs = base + [(i * w, i * w + w) for i in range(n - half)]
    reqs = reqs[:n]
elif kind == "shifted":
    w = 10**9 // (n + 1)
    reqs = [(i * w, i * w + w + w // 2) for i in range(n - 5)]
    reqs += [(rng.randint(0, 10**8), 10**9) for _ in range(5)]
elif kind == "nested":
    top = 10**9 if n >= 100 else 4 * n
    reqs = [(i, top - i) for i in range(n)]
else:
    for _ in range(n):
        s = rng.randint(0, 10**9 - 10**6)
        reqs.append((s, s + rng.randint(1, 10**6)))
print(n)
for s, e in reqs:
    print(s, e)
