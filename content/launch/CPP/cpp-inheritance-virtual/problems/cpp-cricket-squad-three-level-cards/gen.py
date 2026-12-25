import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q = A[1]
kind = A[2] if len(A) > 2 else "mix"
print(q)
size = 0
for i in range(q):
    op = rng.choice([1, 2, 2, 2, 3, 4])
    if size == 0 and rng.random() < 0.8: op = 1
    if kind == "fill": op = 1 if i < q // 2 else rng.choice([2, 3, 4])
    if kind == "play" and size > 3: op = rng.choice([2, 2, 2, 4])
    if kind == "bad" and rng.random() < 0.3:
        print(rng.choice([3, 4]), rng.choice([0, size + 1])); continue
    if op == 1:
        t = 3 if kind in ("all", "big") else rng.randint(1, 3)
        print(1, t, rng.randint(1, 5 if kind == "same" else 10**9)); size += 1
        continue
    k = rng.randint(1, size) if size else rng.choice([0, 1])
    if op == 2:
        runs = rng.choice([0, 24, 25, 29, 30, 49, 50, 51, rng.randint(0, 70)])
        w = rng.choice([0, 1, 2, 2, 3])
        if kind == "big": runs, w = rng.randint(999999000, 10**9), rng.randint(8, 10)
        print(2, k, runs, w)
    else:
        print(op, k)
        if op == 3 and size: size -= 1
