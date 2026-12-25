import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]
top = A[3]
if kind == "random":
    cuts = [(rng.randint(1, top), rng.randint(1, top)) for _ in range(n)]
elif kind == "same":
    cuts = [(top, top)] * n
elif kind == "chain":
    cuts = [(1 + i * top // n, 1 + i * top // n) for i in range(n)]
    rng.shuffle(cuts)
elif kind == "anti":
    cuts = [(1 + i, n - i) for i in range(n)]
    rng.shuffle(cuts)
elif kind == "width":
    cuts = [(top, rng.randint(1, top)) for _ in range(n)]
elif kind == "height":
    cuts = [(rng.randint(1, top), top) for _ in range(n)]
else:
    pool = [(rng.randint(1, top), rng.randint(1, top)) for _ in range(3)]
    cuts = [rng.choice(pool) for _ in range(n)]
print(n)
for a, b in cuts:
    print(a, b)
