import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "big":
        d, h = rng.choice([(200, 50), (2, 5000), (5000, 2)])
    else:
        d, h = rng.randint(1, 5), rng.randint(1, 4)
    print(d, h)
    miss = {"holes": 60, "cold": 30, "none": 0, "big": 10, "empty": 90}[kind]
    lo, hi = {"holes": (-2, 2), "cold": (-9, -1), "none": (-5, 5), "big": (-50, 60), "empty": (0, 3)}[kind]
    for i in range(d):
        print(*["x" if rng.randint(1, 100) <= miss else rng.randint(lo, hi) for _ in range(h)])
