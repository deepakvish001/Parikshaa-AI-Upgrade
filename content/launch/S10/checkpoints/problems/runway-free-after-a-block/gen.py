import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
big = kind in ("wide", "full", "late")
top_p = 10**5 if big else 8
top_a = 10**9 if big else 60
print(n, q)
for i in range(n):
    if kind == "busy":
        print(rng.randint(0, 3), rng.randint(1, 8))
    elif kind == "full":
        print(10**9 - rng.randint(0, 9), top_p - rng.randint(0, 3))
    elif kind == "gaps":
        print(i * 10 + rng.randint(0, 3), rng.randint(1, 3))
    else:
        print(rng.randint(0, top_a), rng.randint(1, top_p))
for k in range(q):
    last = k == q - 1
    if not last and kind != "ask" and rng.random() < (0.05 if kind == "full" else 0.4):
        x = rng.randint(1, n)
        a = rng.choice([0, top_a, rng.randint(0, top_a)])
        print(1, x, a, rng.randint(1, top_p))
    else:
        if kind in ("full", "ask"):
            l = rng.randint(1, max(1, n // 100))
            r = rng.randint(max(l, n - n // 100), n)
        else:
            l = rng.randint(1, n)
            r = rng.randint(l, n)
        s = 10**9 if kind == "full" else rng.choice([0, rng.randint(0, top_a)])
        print(2, l, r, s)
