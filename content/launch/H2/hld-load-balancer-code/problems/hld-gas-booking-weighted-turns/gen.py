import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, servers, top, kind = A[0], A[1], A[2], A[3], A[4]
names = [f"g{i}" for i in range(1, servers + 1)]
rng.shuffle(names)
low = 0 if kind == "zero" else 1
if kind == "equal":
    first = [top] * servers
else:
    first = [rng.randint(low, top) for _ in names]
print(n + 1)
print(" ".join(f"{a} {w}" for a, w in zip(names, first)))
most = 100 if n > 100 else 8
for _ in range(n):
    if rng.random() < (0.2 if kind == "equal" else 0.4):
        w = 0 if kind == "zero" and rng.random() < 0.5 else rng.randint(low, top)
        print("weight", rng.choice(names), w)
    else:
        print("book", rng.randint(1, most))
