import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, top, colours, kind = A[1], A[2], A[3], A[4]
rows = []
for _ in range(q):
    n = rng.randint(3, top)
    m = rng.randint(1, colours)
    if kind == "random":
        k = rng.randint(0, n // 2 + 1)
    elif kind == "half":
        k = n // 2 - rng.randint(0, 1)
    elif kind == "odd":
        k = rng.randint(0, n // 3)
        if (n - k) % 2 == 0:
            k += 1
    elif kind == "none":
        k = 0
    elif kind == "over":
        k = rng.randint(n // 2, n)
    elif kind == "heavy":
        n = top - rng.randint(0, 5)
        k = n // 2 - rng.randint(0, 5)
    elif kind == "third":
        n = top - rng.randint(0, 100)
        k = n // 3 + rng.randint(0, 100)
    rows.append((n, m, max(0, min(n, k))))
print(len(rows))
for row in rows:
    print(*row)
