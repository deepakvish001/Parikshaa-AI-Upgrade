import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, k, q, m = A[1], A[2], A[3], A[4]
print(k, q)
heavy = 0
holder = 0
for step in range(q):
    if kind == "chain":
        if step == 0:
            t = 1
        else:
            t = 3
    elif kind == "self":
        t = rng.choice([1, 2, 3, 3])
    elif kind == "empty":
        t = rng.choice([2, 3, 4, 5, 1] if step % 7 == 0 else [2, 3, 4, 5])
    else:
        t = rng.choice([1, 1, 2, 3, 3, 4, 5])
    if t in (1, 2):
        heavy += 1
        if heavy > 200:
            t = 3
    i = rng.randint(1, k)
    j = i if kind == "self" and rng.random() < 0.7 else rng.randint(1, k)
    if kind == "chain" and t == 3:
        j = holder + 1
        holder = (holder + 1) % k
        i = holder + 1
    top = 1000000 if kind == "max" else 50
    if t == 1:
        if kind == "chain":
            i = 1
        print(1, i, m if kind in ("chain", "max") else rng.randint(1, m), top if kind == "max" else rng.randint(0, top))
    elif t == 4:
        print(4, i)
    elif t == 5:
        print(5, i, rng.choice([0, m - 1, rng.randint(0, m - 1)]), rng.randint(0, top))
    else:
        print(t, i, j)
