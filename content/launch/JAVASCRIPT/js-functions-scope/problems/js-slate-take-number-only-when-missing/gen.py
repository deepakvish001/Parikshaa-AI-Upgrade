import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
for _ in range(q):
    unit = 1 if kind == "one" else rng.randint(1, 2)
    k = {"bare": 1, "given": 3, "take": 2}.get(kind, rng.randint(1, 3))
    scene = rng.randint(1, 50 if kind == "wide" else 3)
    row = [unit, k, scene]
    if k >= 2:
        r = rng.randint(1, 10)
        if kind == "zero":
            row.append(0 if r <= 7 else "-")
        elif kind == "nulls":
            row.append("null" if r <= 7 else "-")
        else:
            row.append("-" if r <= 3 else "null" if r <= 4 else 0 if r <= 6 else rng.randint(1, 999))
    if k >= 3:
        row.append("-" if rng.randint(1, 2) == 1 else "".join(rng.choice("abcde") for _ in range(rng.randint(1, 8))))
    print(*row)
