import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
print(n)
for _ in range(n):
    runs, overs, extra = rng.randint(0, 40), rng.randint(0, 4), rng.randint(0, 5)
    if kind == "big":
        runs, overs = rng.randint(0, 10000), rng.randint(0, 100)
    elif kind == "none":
        overs = extra = 0
    elif kind == "tie":
        runs, overs, extra = rng.choice([(6, 1, 0), (12, 2, 0), (3, 0, 3), (0, 0, 0), (7, 1, 0)])
    elif kind == "few" and rng.randint(1, 2) == 1:
        overs = extra = 0
    print(runs, overs, extra)
