import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
for _ in range(n):
    code = "".join(rng.choice("ABKM" if kind != "one" else "A") for _ in range(rng.randint(1, 5 if kind != "one" else 1)))
    p = {"zero": 0, "big": 100000, "small": rng.randint(0, 109)}.get(kind, rng.randint(0, 100000))
    print(code, p)
ops = ["show", "raw", "num", "tag", "plate", "diff", "less", "row", "top", "add"]
for _ in range(q):
    op = rng.choice(["add", "show", "top", "less"] if kind == "change" else ops)
    i, j = rng.randint(1, n), rng.randint(1, n)
    if op == "top":
        print(op)
    elif op == "add":
        print(op, i, rng.randint(0, 9 if kind == "small" else 100000 if kind == "big" else 500))
    elif op in ("plate", "diff", "less", "row"):
        print(op, i, j)
    else:
        print(op, i)
