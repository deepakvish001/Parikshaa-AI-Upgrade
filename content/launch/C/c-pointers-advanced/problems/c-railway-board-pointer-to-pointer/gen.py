import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
if kind in ("two", "tiebig"):
    pool = ["GOA", "PUNE", "PUN"]
    names = [rng.choice(pool) for _ in range(n)]
elif kind == "same":
    names = ["MAIL"] * n
elif kind == "down":
    names = [f"T{n - i:05d}" for i in range(n)]
else:
    names = ["".join(rng.choice(abc) for _ in range(rng.randint(1, 8 if kind != "short" else 2))) for _ in range(n)]
print(n, q)
print(*names)
sorts = 0
big = n > 100
gap = max(1, q // 10)
for i in range(q):
    if i == q - 1:
        print("I" if kind != "screens" else "S", rng.randint(1, n))
        continue
    if sorts < 10 and (i % gap == 1 if big else rng.randint(1, 6) == 1):
        sorts += 1
        print("A")
        continue
    op = rng.choice("BPWSSI" if kind != "screens" else "BPPWWS")
    if op in "SI":
        print(op, rng.randint(1, n))
    else:
        print(op, rng.randint(1, n), rng.randint(1, n))
