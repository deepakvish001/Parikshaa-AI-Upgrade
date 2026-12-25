import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind in ("small", "ones", "single", "two"):
    if kind == "single":
        a = [rng.randint(1, 8)]
    elif kind == "ones":
        a = [1] * rng.randint(1, 7)
    elif kind == "two":
        a = [rng.randint(1, 6), rng.randint(1, 6)]
    else:
        a = [rng.randint(1, 3) for _ in range(rng.randint(1, 4))]
    k = rng.randint(0, max(0, sum(a) - len(a) + (1 if rng.random() < 0.2 else 0)))
else:
    if kind == "halves":
        a = [150, 150]
    elif kind == "thirds":
        a = [100, 100, 100]
    elif kind == "distinct":
        a = [1] * 300
    elif kind == "tens":
        a = [10] * 30
    elif kind == "pairs":
        a = [2] * 150
    elif kind == "lopsided":
        a = [200] + [1] * 100
    else:
        a = []
        while sum(a) < 300:
            a.append(rng.randint(1, min(25, 300 - sum(a))))
    top = sum(a) - len(a)
    k = 0 if kind in ("distinct", "halves") else rng.randint(0, max(0, top // 3))
    if kind == "lopsided":
        k = 110
print(len(a), k)
print(*a)
