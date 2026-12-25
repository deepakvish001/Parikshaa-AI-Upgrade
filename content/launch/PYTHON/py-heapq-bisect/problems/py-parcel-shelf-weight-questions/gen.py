import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
top = {"few": 5, "one": 1}.get(kind, 10**6)
print(q)
for i in range(q):
    r = 0 if kind in ("heavy", "few", "one") else rng.randint(0, 1)
    if i == q - 1:
        print(r, "between", 1, 10**6)
        continue
    if kind == "heavy":
        op = "put" if i < q // 2 else rng.choice(("between", "lighter"))
    else:
        op = rng.choice(("put", "put", "put", "take", "between", "lighter"))
    w = rng.randint(1, top)
    if kind == "falling" and op == "put":
        w = 10**6 - i
    if kind == "rising" and op == "put":
        w = i + 1
    if op == "between":
        a, b = sorted((w, rng.randint(1, top)))
        if kind == "few" and rng.random() < 0.3:
            b = a
        print(r, op, a, b)
    else:
        print(r, op, w)
