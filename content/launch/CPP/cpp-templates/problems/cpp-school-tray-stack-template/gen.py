import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
dumps = 0
for i in range(q):
    t = {"one": 1, "marks": rng.randint(2, 3), "roll": 4, "deep": rng.randint(1, 4)}.get(kind, rng.randint(1, 4))
    op = rng.choice(["push", "push", "push", "take", "look", "count", "dump"])
    if kind == "drain":
        op = rng.choice(["push", "take", "take", "look", "count"])
    if kind == "deep":
        op = "push" if i < q * 3 // 4 else rng.choice(["take", "count"])
        if i % 100 == 99:
            op = "dump"
    if op == "dump":
        dumps += 1
        if dumps > (20 if q > 200 else 200):
            op = "count"
    if op == "push":
        if t == 1:
            print(t, op, "".join(rng.choice("abcde") for _ in range(rng.randint(1, 8 if kind == "big" else 3))))
        else:
            lim = 10**6 if kind == "big" else 20
            print(t, op, rng.randint(-lim, lim))
    else:
        print(t, op)
