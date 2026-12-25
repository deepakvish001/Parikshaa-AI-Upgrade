import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, size, kind = A[1], A[2], A[3]
stalls = ["bangles", "chaat", "kites", "lamps", "masks", "pots", "toys", "wheel"]
print(t)
for _ in range(t):
    n = size if kind in ("big", "dense") else rng.randint(1, size)
    ss = stalls[: rng.randint(2, 3 if kind == "dense" else 8)]
    top = {"dense": 3, "sparse": 30}.get(kind, rng.randint(1, 12))
    print(n)
    for _ in range(n):
        print(rng.choice(ss), rng.randint(1, top), rng.choice([1, 1000, rng.randint(1, 1000)]))
