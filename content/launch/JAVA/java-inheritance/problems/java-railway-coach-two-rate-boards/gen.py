import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = 1000000 if kind in ("big", "totals") else 20
print(n, q)
for i in range(n):
    ac = kind == "ac" or (kind != "plain" and rng.randint(0, 1))
    r = top if kind == "big" else rng.randint(0, top)
    print("A", r, top if kind == "big" else rng.randint(0, top)) if ac else print("C", r)
for i in range(q):
    if kind == "totals":
        op = "t" if i % 2 else rng.choice("ra")
    else:
        op = "t" if i == q - 1 else rng.choice({"shows": "sssrat", "reprints": "rrrst", "revises": "aaast"}.get(kind, "rast"))
    x = rng.randint(1, n)
    if op == "t":
        print("t")
    elif op == "s":
        print("s", x)
    else:
        print(op, x, rng.randint(0, top))
