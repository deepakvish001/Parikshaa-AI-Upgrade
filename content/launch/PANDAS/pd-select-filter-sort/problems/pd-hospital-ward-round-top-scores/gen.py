import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, top, kind = A[1], A[2], A[3]
per = max(1, min(top, 3000 // t))
print(t)
for _ in range(t):
    n = per if kind in ("big", "flat", "gone") else rng.randint(1, per)
    k = rng.randint(1, 3)
    if kind == "big":
        k = rng.randint(1, 1000)
    print(n, k)
    pool = max(1, n if kind == "big" else n // 2)
    for i in range(n):
        status = "in" if rng.randint(1, 3) > 1 else "out"
        if kind == "gone" and i >= n // 2:
            status = "out"
        score = 50 if kind == "flat" else rng.randint(0, 100 if kind == "big" else 5)
        print(f"p{rng.randint(1, pool)}", status, score)
