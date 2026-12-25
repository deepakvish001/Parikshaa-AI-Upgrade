import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, hi, kind = A[1], A[2], A[3]
print(q)
for i in range(q):
    if kind == "takersfirst":
        cook = i >= q // 2
    elif kind == "cookfirst":
        cook = i < q // 3
    else:
        cook = rng.random() < (0.35 if kind == "starve" else 0.45)
    if cook:
        print("A", rng.randint(1, max(1, hi // 3) if kind in ("starve", "takersfirst") else hi))
    else:
        k = rng.randint(1, hi)
        if kind == "bigfirst":
            k = hi if i < 3 else rng.randint(1, max(1, hi // 4))
        print("T", k)
