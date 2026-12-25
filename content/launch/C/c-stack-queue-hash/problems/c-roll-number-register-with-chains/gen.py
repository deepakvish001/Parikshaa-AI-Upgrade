import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind = A[1], A[2], A[3]
print(m, q)
pool_size = {"few": 4, "many": 1000, "clash": 30}.get(kind, 12)
if kind == "clash":
    pool = [m * k for k in range(-15, 15)]
elif kind == "limits":
    pool = [-2147483648, 2147483647, -1, 0, 1, -2147483647, 2147483646]
else:
    pool = [rng.randint(-10**9, 10**9) if kind == "many" else rng.randint(-20, 20) for _ in range(pool_size)]
w = {"add": [7, 1, 1, 1], "remove": [4, 1, 4, 1], "many": [6, 2, 1, 1]}.get(kind, [4, 2, 2, 2])
for _ in range(q):
    op = rng.choices([1, 2, 3, 4], weights=w)[0]
    roll = rng.choice(pool)
    if op == 1:
        print(1, roll, rng.randint(1, 10**6 if q > 50 else 3))
    else:
        print(op, roll)
