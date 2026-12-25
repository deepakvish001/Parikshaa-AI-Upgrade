import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, hi, kind = A[1], A[2], A[3]
print(q)
W = {"mix": [5, 2, 3], "grow": [8, 1, 2], "cuts": [4, 4, 2], "up": [6, 1, 3], "down": [6, 1, 3], "zig": [6, 1, 3]}[kind]
used = []
step = 0
for t in range(q):
    op = rng.choices(["add", "cut", "depth"], W)[0]
    if kind in ("up", "down", "zig") and t < q * 2 // 3:
        step += 1
        x = step if kind == "up" else hi - step if kind == "down" else (step if step % 2 else hi - step)
        print("add", x)
        used.append(x)
        continue
    x = rng.choice(used) if used and (op != "add" or rng.random() < 0.15) and rng.random() < 0.85 else rng.randint(1, hi)
    if op == "add":
        used.append(x)
    print(op, x)
