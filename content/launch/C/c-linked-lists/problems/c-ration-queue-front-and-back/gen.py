import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
size = 0
for _ in range(q):
    op = {"front": "F", "back": "B", "place": "P"}.get(kind) or rng.choice("FBP")
    t = rng.choice([1, 10**9]) if kind == "big" else rng.randint(1, 9)
    if op == "P":
        k = rng.choice([1, 2, size, size + 1, size + 2, 10**9, rng.randint(1, size + 1)])
        if kind == "head":
            k = 1
        if kind == "far":
            k = 10**9
        print("P", max(1, k), t)
    else:
        print(op, t)
    size += 1
