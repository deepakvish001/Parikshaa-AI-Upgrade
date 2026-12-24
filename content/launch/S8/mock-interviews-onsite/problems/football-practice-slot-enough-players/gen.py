import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, b, T, d, kind = A[1], A[2], A[3], A[4], A[5]
k = rng.randint(1, n)
if kind == 1:
    rows = []
    step = T // (b + 1)
    for i in range(b):
        a = i * step
        rows.append((1, a, a + step // 2))
    print(n, n, T // 2, T, len(rows))
    for r in rows:
        print(*r)
else:
    free_from = {}
    rows = []
    gap = max(1, T * n // (b + 1) // 2) if b else 1
    for _ in range(b):
        p = rng.randint(1, n)
        a = free_from.get(p, 0) + rng.randint(0, gap)
        if a >= T:
            continue
        e = min(T, a + rng.randint(1, gap))
        free_from[p] = e
        rows.append((p, a, e))
    rng.shuffle(rows)
    print(n, k, min(d, T), T, len(rows))
    for r in rows:
        print(*r)
