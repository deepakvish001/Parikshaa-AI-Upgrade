import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = {"dup": 3, "big": 1000}.get(kind, 9)
items = [rng.randint(1, top) for _ in range(n)]
print(n, q)
print(*items)
pool = {"mix": ["take", "first", "bad", "all", "hand", "two"], "dup": ["take", "bad", "first"], "stop": ["first", "take"], "hand": ["hand", "two"], "big": ["all", "take", "bad", "two", "hand"]}[kind]
for _ in range(q):
    c = rng.choice(pool)
    if c == "all":
        print(c)
        continue
    edge = rng.choice([n - 1, n, n + 1, rng.randint(0, n + 1)])
    if c == "take":
        edge = max(1, min(1001, edge))
    elif c == "first":
        edge = rng.randint(0, 3)
    elif c == "bad":
        edge = rng.choice(items) if rng.random() < 0.7 else rng.randint(1, min(1000, top + 1))
    else:
        edge = max(0, min(1001, edge))
    print(c, edge)
