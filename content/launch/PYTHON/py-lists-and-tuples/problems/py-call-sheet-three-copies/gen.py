import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind, shape = A[1], A[2], A[3], A[4]
width = {"empty": 0, "wide": 20, "small": 3}[shape]
print(n, kind, q)
rows = []
for _ in range(n):
    k = width if shape != "small" else rng.randint(0, width)
    print(*([k] + [rng.randint(-9, 9) if shape == "small" else rng.randint(-1000, 1000) for _ in range(k)]))
for _ in range(q):
    who = rng.choice(["orig", "copy"])
    op = rng.choice(["set", "set", "add", "row", "swap"])
    v = rng.randint(-9, 9) if shape == "small" else rng.randint(-1000, 1000)
    i = rng.randint(1, n + 1)
    if op == "row" and width == 20:
        op = "set"
    if op == "set":
        print(who, op, i, rng.randint(1, max(1, width)), v)
    elif op == "row":
        print(who, op, v)
    else:
        print(who, op, i, v)
