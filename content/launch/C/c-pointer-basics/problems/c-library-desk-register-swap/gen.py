import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind = A[1], A[2], A[3]
print(m, q)
print(*[rng.randint(0, 9) for _ in range(m)])
print(*[rng.randint(0, 9) for _ in range(m)])
def page():
    if kind == "edge":
        return rng.choice([0, 1, m, m + 1, -1, 10**9, -10**9])
    if kind == "last":
        return m
    return rng.randint(0, m + 1)
for k in range(q):
    if kind in ("swaps", "allswap"):
        op = 1 if kind == "allswap" or k % 50 else 3
    elif kind == "add":
        op = 2 if k % 9 else 1
    else:
        op = rng.randint(1, 3)
    if op == 1:
        print(1)
    elif op == 2:
        print(2, page(), 1000 if kind == "add" else rng.randint(-1000, 1000))
    else:
        print(3, page())
