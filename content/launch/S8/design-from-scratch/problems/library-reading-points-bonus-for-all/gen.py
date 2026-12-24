import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, ids, mode = A[1], A[2], A[3]
top = 9 if mode in ("small", "fill") else 10**9
print(q)
for i in range(q):
    r = rng.random()
    if mode == "fill":
        if i < q // 2:
            print("join", i + 1, rng.randint(0, top))
        elif i == q - 1:
            print("get", 1)
        else:
            print("bonus", rng.randint(1, top))
        continue
    who = rng.randint(1, ids)
    if i == q - 1:
        print("get", who)
    elif r < 0.35:
        print("join", who, rng.randint(0, top))
    elif r < 0.55:
        print("bonus", rng.randint(1, top))
    elif r < 0.85:
        print("get", who)
    else:
        print("leave", who)
