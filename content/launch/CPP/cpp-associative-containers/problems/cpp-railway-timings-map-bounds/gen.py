import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
hi = {"tiny": 8, "small": 30, "big": 10**9, "ends": 3}.get(kind, 20)
print(q)
if kind in ("late", "early", "sweep"):
    half = q // 2
    for i in range(half):
        print(1, 10**9 - half + i, rng.randint(1, 99999))
    for i in range(q - half):
        if kind == "sweep" and i % 50 == 49:
            a = 10**9 - half + rng.randint(0, half - 5)
            print(5, a, a + 3)
        elif kind == "early":
            print(rng.randint(2, 4), rng.randint(0, 100))
        else:
            print(2, rng.randint(10**9 - 100, 10**9))
else:
    for i in range(q):
        t = rng.choice([1, 1, 1, 2, 3, 4, 5])
        def pick():
            v = rng.randint(0, hi)
            if kind == "ends":
                v = rng.choice([0, 1, 10**9 - 1, 10**9])
            return v
        if t == 1:
            print(1, pick(), rng.randint(1, 99999))
        elif t == 5:
            a, b = sorted((pick(), pick()))
            if kind == "big":
                b = min(10**9, a + rng.randint(0, 10**6))
            print(5, a, b)
        else:
            print(t, pick())
