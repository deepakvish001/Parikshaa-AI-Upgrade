import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
M = 1000002
print(n, q, rng.randint(0, M))
def num():
    return rng.choice([0, 1, 2, M, rng.randint(0, M)])
for i in range(q):
    b = rng.randint(1, n)
    a = rng.randint(1, n)
    if kind == "pingpong":
        if i == 0:
            print("count", 1)
        elif i < q - 200:
            print("copy", 1 if i % 2 else 2, 2 if i % 2 else 1)
        else:
            print("press", 1)
        continue
    ops = ["add", "mul", "neg", "count", "clear", "copy", "press", "save", "restore"]
    w = [2, 1, 1, 2, 1, 3, 9, 1, 1]
    if kind == "counts":
        w = [0, 0, 0, 3, 0, 4, 10, 1, 1]
    if kind == "state":
        w = [1, 0, 0, 3, 1, 2, 8, 3, 3]
    if kind == "presses":
        w = [0.01, 0.01, 0.01, 0.01, 0, 0.01, 10, 0, 0]
    if kind == "saves":
        w = [1, 1, 0, 2, 1, 1, 3, 5, 5]
    op = rng.choices(ops, w)[0]
    if op in ("add", "mul"):
        print(op, b, num())
    elif op in ("neg", "count", "clear", "press"):
        print(op, b)
    elif op == "copy":
        print(op, a, b)
    else:
        print(op)
