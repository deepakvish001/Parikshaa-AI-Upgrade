import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, q, kind = A[1], A[2], A[3]
pool = ["asha", "bilal", "chitra", "dev", "esha", "farid", "gita", "hari"]
print(t, q)
for _ in range(t):
    k = 0 if kind == "empty" else 5 if kind == "full" else rng.randint(0, 3)
    print(k, *[rng.choice(pool) for _ in range(k)])
made = 0
for i in range(q):
    c = 1 if kind in ("one", "chain", "fork") else rng.randint(1, t)
    add = i == 0 or rng.randint(1, 10) <= {"chain": 9, "shows": 4, "one": 6, "fork": 6}.get(kind, 6)
    if kind == "chain":
        v = made
    elif kind == "fork":
        v = 0
    else:
        v = rng.randint(0, made)
    if add:
        print("add", v, c, rng.choice(pool))
        made += 1
    else:
        print("show", rng.randint(0, made), c)
