import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top, kind = A[1], A[2], A[3]
rows = []
for i in range(n):
    if kind == "random":
        a, b = rng.randint(1, top), rng.randint(1, top)
        rows.append((min(a, b), max(a, b)))
    elif kind == "narrow":
        a = rng.randint(1, top)
        rows.append((a, min(top, a + rng.randint(0, 2))))
    elif kind == "common":
        m = (top + 1) // 2
        rows.append((rng.randint(1, m), rng.randint(m, top)))
    elif kind == "swing":
        rows.append((1, 1) if i % 2 == 0 else (top, top))
    elif kind == "wide":
        if i % 3 == 0:
            a = rng.randint(1, top)
            rows.append((a, a))
        else:
            a = rng.randint(1, max(1, top // 4))
            rows.append((a, rng.randint(max(a, top - top // 4), top)))
    elif kind == "stairs":
        a = 1 + i * (top - 1) // max(1, n)
        rows.append((a, min(top, a + rng.randint(0, 3))))
    else:
        rows.append((1, top) if i < n - 2 else ((top, top) if i == n - 2 else (1, 1)))
print(n)
for l, r in rows:
    print(l, r)
