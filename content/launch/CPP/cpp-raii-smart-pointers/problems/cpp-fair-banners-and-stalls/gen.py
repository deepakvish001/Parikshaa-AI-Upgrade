import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, kind = A[1], A[2], A[3], A[4]
print(n, m, q)
W = {"mix": [4, 2, 2, 3, 3, 1, 1], "churn": [5, 5, 1, 2, 4, 1, 1], "shift": [4, 1, 6, 3, 2, 0, 0],
     "photo": [3, 4, 1, 2, 4, 3, 2], "money": [2, 1, 1, 7, 2, 0, 0], "full": [3, 1, 3, 4, 3, 1, 1]}[kind]
ops = ["open", "close", "shift", "sell", "ask", "photo", "done"]
for t in range(q):
    op = rng.choices(ops, W)[0]
    if kind == "full" and t < min(n, q // 2):
        print("open", t + 1, rng.randint(1, m))
        continue
    if kind == "money" and t < 2:
        print("open", 1, 1) if t == 0 else print("sell", 1, 1000000000)
        continue
    p, s = rng.randint(1, n), rng.randint(1, m)
    if kind == "money" and op == "close" and rng.random() < 0.8:
        op = "sell"
    if op == "open":
        print(op, p, s)
    elif op == "close":
        print(op, p)
    elif op == "shift":
        print(op, p, rng.randint(1, n))
    elif op == "sell":
        print(op, p, 1000000000 if kind == "money" else rng.randint(1, 20))
    elif op == "done":
        print(op)
    else:
        print(op, s)
