import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n, q = A[1], A[2], A[3]
rows = []
if kind == "falling":
    for i in range(n):
        rows.append((1 + i % max(1, n // 4), max(1, 10000 - i * 10000 // n)))
elif kind == "equal":
    for i in range(n):
        rows.append((rng.randint(1, min(n, 3)), 7))
elif kind == "late":
    groups = max(1, int(n ** 0.5))
    for i in range(n):
        a = 1 + i % groups
        rows.append((a, 10000 if i >= n - groups else (5000 if i < groups else rng.randint(1, 5000))))
elif kind == "saw":
    for i in range(n):
        rows.append((1 + i % max(1, n // 9), [5, 3, 1, 2, 4, 6][rng.randrange(6)]))
elif kind == "distinct":
    for i in range(n):
        rows.append((i + 1, rng.randint(1, 10000)))
elif kind == "one":
    for i in range(n):
        rows.append((1, rng.randint(1, 10000)))
else:
    acc = {"two": min(n, 2), "few": min(n, 4), "many": max(1, n // 3), "pairs": max(1, n // 2)}[kind]
    top = 5 if kind in ("two", "few") else 10000
    for i in range(n):
        rows.append((rng.randint(1, acc), rng.randint(1, top)))
print(n, q)
for a, x in rows:
    print(a, x)
for k in range(q):
    if n > 100:
        if k % 4 == 3:
            l = rng.randint(1, n)
            r = rng.randint(l, n)
        else:
            l = rng.randint(1, n // 20)
            r = rng.randint(n - n // 20, n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
    print(l, r)
