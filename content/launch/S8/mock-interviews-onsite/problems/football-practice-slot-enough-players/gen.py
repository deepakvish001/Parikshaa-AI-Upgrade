import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, b, T, d, kind = A[1], A[2], A[3], A[4], A[5]
# args: seed n b T d kind. kind: 0 random, 1 many short gaps, 2 one player hands over to the next
# at the same minute, 3 only one gap is exactly d and the rest are d - 1, 4 every gap is d - 1.
k = rng.randint(1, n)
if kind == 2:
    step = rng.randint(100, T // (b + 1))
    rows = [(1, 0, step), (2, 0, step)]
    for i in range(1, b - 1):
        rows.append((i % n + 1, i * step, (i + 1) * step))
    end = (b - 1) * step
    rng.shuffle(rows)
    print(n, n - 1, end - step, end, len(rows))
    for r in rows:
        print(*r)
elif kind in (3, 4):
    good = rng.randint(b // 2, b - 2) if kind == 3 else -1
    at, rows = 0, []
    for i in range(b):
        e = at + rng.randint(1, 2000)
        rows.append((rng.randint(1, n), at, e))
        at = e + (d if i == good else d - 1)
    end = at
    rng.shuffle(rows)
    print(n, n, d, end, len(rows))
    for r in rows:
        print(*r)
elif kind == 1:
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
