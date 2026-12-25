import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top, k, kind = A[1], A[2], A[3], A[4]
def fib(limit):
    x, y = 1, 2
    while y + x <= limit:
        x, y = y, x + y
    return y, x
rows = []
for i in range(n):
    if kind == "thin":
        rows.append((rng.randint(top // 2 or 1, top), rng.randint(1, 3)))
    elif kind == "fib":
        x, y = fib(top)
        g = rng.randint(1, max(1, top // x))
        rows.append((x * g, y * g) if rng.random() < 0.5 else (y, x))
    elif kind == "pairs":
        if i % 2 == 0:
            p = (rng.randint(1, top), rng.randint(1, top))
            rows.append(p)
        else:
            rows.append((p[1], p[0]))
    elif kind == "square":
        x = rng.randint(1, top)
        rows.append((x, x))
    else:
        rows.append((rng.randint(1, top), rng.randint(1, top)))
if kind == "one":
    rows = [(top, 1)]
print(len(rows), k)
for x, y in rows:
    print(x, y)
