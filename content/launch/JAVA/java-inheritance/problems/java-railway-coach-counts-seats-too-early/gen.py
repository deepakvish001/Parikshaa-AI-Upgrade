import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 1000 if kind in ("big", "totals") else 6
print(n, q)
for _ in range(n):
    k = {"plain": "C", "sleeper": "S", "chair": "H", "big": "S"}.get(kind, rng.choice("CSH"))
    r = top if kind == "big" else rng.randint(1, top)
    print(k, r) if k == "C" else print(k, r, rng.randint(0, 5))
for i in range(q):
    if kind == "totals":
        op = "g" if i % 2 else "u"
    else:
        op = "g" if i == q - 1 else rng.choice({"changes": "uuusg", "shows": "sssug"}.get(kind, "usg"))
    x = rng.randint(1, n)
    if op == "g":
        print("g")
    elif op == "s":
        print("s", x)
    else:
        print("u", x, rng.randint(0, 5))
