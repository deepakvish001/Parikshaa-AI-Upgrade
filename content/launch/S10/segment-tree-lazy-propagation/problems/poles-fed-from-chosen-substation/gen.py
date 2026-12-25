import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 10**6 if kind != "tiny" else 3 * n + 3
pos = sorted(rng.sample(range(1, top + 1), n))
heavy = kind in ("big", "wide", "inside")
w = [1000 if heavy else rng.randint(1, 3 if kind == "tiny" else 1000) for _ in range(n)]
if kind == "wide" and n > 1:
    pos = list(range(1, n // 2 + 1)) + list(range(10**6 - (n - n // 2) + 1, 10**6 + 1))
print(n, q)
print(*pos)
print(*w)
for i in range(q):
    if kind in ("wide", "big", "inside"):
        l = rng.randint(1, max(1, n // 50))
        r = n - rng.randint(0, n // 50)
        r = max(l, r)
    else:
        l = rng.randint(1, n)
        r = rng.randint(1, n)
        l, r = min(l, r), max(l, r)
    if (rng.random() < 0.5 and i < q - 1):
        if kind == "inside":
            p = rng.randint(l, r)
        elif kind == "wide" or kind == "big":
            p = rng.choice([1, n, rng.randint(1, n)])
        else:
            p = rng.randint(1, n)
        print(1, l, r, p)
    else:
        print(2, l, r)
