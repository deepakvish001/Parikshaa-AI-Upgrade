import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
c = rng.randint(0, 1000) if kind == "rich" else (0 if kind in ("poor", "burst", "ties") else rng.randint(0, 20))
print(c, q)
for i in range(q):
    if kind == "burst":
        if i < q - 3:
            print("W", rng.randint(1, 50))
        else:
            print("D", rng.randint(100, 1000))
        continue
    p = {"poor": 0.75, "rich": 0.8, "ties": 0.6}.get(kind, 0.6)
    if rng.random() < p:
        if kind == "ties":
            print("W", rng.choice([5, 10]))
        elif kind == "rich":
            print("W", rng.randint(1, 1000))
        else:
            print("W", rng.randint(1, 30))
    else:
        print("D", rng.choice([5, 10, 15]) if kind == "ties" else rng.randint(1, 1000 if kind == "rich" else 40))
