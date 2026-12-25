import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, q, kind = A[1], A[2], A[3]
names = ["ram", "sita", "gopal", "meena", "raju", "lali", "bhola"]
top = {"ties": 3, "mix": 50, "wide": 1000000000, "adds": 1000000000, "show": 20, "up": 1000000000}[kind]
print(k, q)
step = 0
for _ in range(q):
    ops = ["pumpkin", "melon", "pumpkin", "melon", "merge", "show", "take"]
    if kind == "adds":
        ops = ["pumpkin", "melon", "pumpkin", "melon", "show", "merge"]
    if kind == "show":
        ops = ["pumpkin", "melon", "show", "show", "take", "merge"]
    op = rng.choice(ops)
    if op in ("pumpkin", "melon"):
        step += 1
        w = step * 1000 if kind == "up" else rng.choice([1, top, rng.randint(1, top)])
        print(op, rng.choice(names), w)
    elif op == "merge":
        print("merge")
    else:
        print(op, rng.choice("po"))
