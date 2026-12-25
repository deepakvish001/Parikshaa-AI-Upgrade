import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
M = 1000
if kind == "small":
    k = rng.randint(1, 4)
    rows = [[rng.randint(0, 4) for _ in range(rng.randint(1, 3))] for _ in range(k)]
elif kind == "nozero":
    k = rng.randint(1, 4)
    rows = [[rng.randint(1, 5) for _ in range(rng.randint(1, 4))] for _ in range(k)]
elif kind == "zeros":
    k = rng.randint(1, 4)
    rows = [[rng.choice([0, 0, 2, 3]) for _ in range(rng.randint(1, 3))] for _ in range(k)]
elif kind == "equal":
    v = rng.randint(1, 4)
    rows = [[v] * 3 for _ in range(rng.randint(1, 4))]
elif kind == "many":
    rows = [[rng.randint(0, M)] for _ in range(100000)]
elif kind == "long":
    rows = [[rng.randint(900, M) for _ in range(100000)]]
elif kind == "mid":
    rows = [[rng.randint(1, M) for _ in range(10)] for _ in range(10000)]
elif kind == "max":
    rows = [[M] * 100000]
elif kind == "maxmany":
    rows = [[M] * 4 for _ in range(25000)]
else:
    rows = [[rng.choice([0, M, M, M, M]) for _ in range(5)] for _ in range(20000)]
print(len(rows))
for r in rows:
    print(len(r), *r)
