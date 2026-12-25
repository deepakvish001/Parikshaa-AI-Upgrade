import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


m, n, kind, top = A[1], A[2], A[3], A[4]
b = arr(m, 0, top)
rows = []
for i in range(n):
    d, w = rng.randint(1, m), rng.randint(0, top)
    if kind == "early":
        d = min(rng.randint(1, m) for _ in range(4))
    elif kind == "late":
        d = max(rng.randint(1, m) for _ in range(3))
    elif kind == "last":
        d = m
    elif kind == "one":
        d = 1
    elif kind == "greedytrap":
        # dear groups can wait, cheaper ones cannot; the early days have the big grants
        d = m - i % max(1, m // 3) if i % 2 else rng.randint(1, max(1, m // 3))
        w = rng.randint(top // 2, top) if i % 2 else rng.randint(top // 4, max(1, top // 2))
    elif kind == "stairs":
        d = i % m + 1
    elif kind == "full":
        w = top
    rows.append((d, w))
if kind == "greedytrap":
    b.sort(reverse=True)
elif kind == "early":
    b.sort()
elif kind == "full":
    b = [top] * m
elif kind == "late" and m > 1:
    b[-1] = 0
elif kind == "stairs":
    b.sort(reverse=True)
print(m, n)
print(*b)
for d, w in rows:
    print(d, w)
