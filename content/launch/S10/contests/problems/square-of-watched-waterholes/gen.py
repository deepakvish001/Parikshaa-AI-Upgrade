import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
print(n, m)
for i in range(m):
    if kind == "full":
        l, r = 1, n
    elif kind == "points":
        l = r = rng.randint(1, n)
    elif kind == "nested":
        l = i % ((n + 1) // 2) + 1
        r = n + 1 - l
    elif kind == "long":
        l = rng.randint(1, max(1, n // 10))
        r = rng.randint(n - n // 10, n)
    elif kind == "left":
        l, r = 1, rng.randint(1, n)
    elif kind == "right":
        l, r = rng.randint(1, n), n
    elif kind == "short":
        l = rng.randint(1, n)
        r = min(n, l + rng.randint(0, 3))
    elif kind == "same":
        l, r = n // 3 + 1, 2 * n // 3 + 1
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    p = rng.choice([1, 99, 50]) if kind in ("full", "same") else rng.randint(1, 99)
    print(l, r, p)
