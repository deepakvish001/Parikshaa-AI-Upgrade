import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
W = {"mix": [4, 1, 4, 4, 1, 1], "pairs": [2, 0, 6, 5, 0, 0], "gone": [4, 4, 4, 4, 1, 1],
     "call": [3, 3, 3, 4, 3, 1], "full": [1, 0, 5, 4, 0, 0]}[kind]
ops = ["join", "leave", "pair", "ask", "hold", "free"]
for t in range(q):
    if kind in ("full", "pairs") and t < min(n, q // 2):
        print("join", t + 1)
        continue
    op = rng.choices(ops, W)[0]
    i = rng.randint(1, n)
    if op == "pair":
        j = rng.randint(1, n - 1)
        j += j >= i
        print(op, i, j)
    elif op == "free":
        print(op)
    else:
        print(op, i)
