import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
q = n
top = 30 if n <= 60 else 10**6
cuts = []
for i in range(n):
    s = rng.randint(1, top - 1)
    if kind == "short":
        e = min(top, s + rng.randint(1, 3))
    elif kind == "long":
        e = rng.randint(max(s + 1, top // 2), top) if s < top // 2 else min(top, s + rng.randint(1, 3))
    else:
        e = rng.randint(s + 1, top)
    cuts.append((s, e))
if kind == "one":
    cuts = [(top // 3, 2 * top // 3)] * n
print(n, q)
for s, e in cuts:
    print(s, e)
for _ in range(q):
    l, r = sorted(rng.sample(range(1, top + 1), 2))
    if kind == "edge":
        a, b = cuts[rng.randrange(n)]
        l, r = sorted((rng.choice([a, b]), rng.randint(1, top)))
        if l == r:
            l, r = a, b
    if kind == "wide":
        l, r = rng.randint(1, 50), top - rng.randint(0, 50)
    print(l, r)
