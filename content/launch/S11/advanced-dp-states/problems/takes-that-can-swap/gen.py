import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    m = rng.randint(1, 4)
    length = rng.randint(1, 7)
    d = rng.choice([0.0, 0.3, 0.6, 1.0])
    pairs = [(u, v) for u in range(1, m + 1) for v in range(u + 1, m + 1) if rng.random() < d]
else:
    m, length = A[2], A[3]
    every = [(u, v) for u in range(1, m + 1) for v in range(u + 1, m + 1)]
    if kind == "none":
        pairs = []
    elif kind == "all":
        pairs = every
    elif kind == "path":
        pairs = [(u, u + 1) for u in range(1, m)]
    elif kind == "star":
        pairs = [(1, v) for v in range(2, m + 1)]
    else:
        pairs = [e for e in every if rng.random() < 0.4]
rng.shuffle(pairs)
print(m, length, len(pairs))
for u, v in pairs:
    print(u, v)
