import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, q, kind = A[1], A[2], A[3]
top = 1000000000
print(m, q)
if kind == "big":
    goals = [top] * m
elif kind == "tiny":
    goals = [rng.randint(1, 6) for _ in range(m)]
elif kind == "long":
    goals = [top] * m
else:
    goals = [rng.randint(5, 40) for _ in range(m)]
print(*goals)
for _ in range(q):
    i = rng.randint(1, m)
    zero = {"undo": 0.5, "long": 0.05}.get(kind, 0.2)
    if rng.random() < zero:
        x = 0
    elif kind == "big":
        x = rng.randint(top // 3, top)
    elif kind == "long":
        x = rng.randint(1, 9)
    elif kind == "tiny":
        x = rng.randint(1, 3)
    else:
        x = rng.randint(1, 12)
    print(i, x)
