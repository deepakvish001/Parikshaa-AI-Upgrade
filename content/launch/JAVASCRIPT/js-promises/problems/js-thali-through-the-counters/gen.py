import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

start, m, kind = A[1], A[2], A[3]
top = 5 if kind == "small" else 1000
print(start, m)
for _ in range(m):
    op = {"add": "add", "take": "take", "limit": "limit"}.get(kind) or rng.choice(["add", "take", "limit"])
    d = 0 if kind == "plain" else 3 if kind == "add" else rng.randint(0, 3)
    print(op, rng.randint(0, top), d)
