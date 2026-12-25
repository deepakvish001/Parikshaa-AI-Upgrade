import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, m, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = m if kind in ("full", "reverse") else rng.randint(1, m)
    buses = rng.sample(range(1, 1000), n)
    if kind == "rowlike":
        buses = rng.sample(range(0 + 1, n + 1), n)
    if kind == "inorder":
        asked = buses[:rng.randint(1, n)]
    elif kind == "reverse":
        asked = buses[::-1]
    elif kind == "repeat":
        asked = [rng.choice(buses[:2]) for _ in range(rng.randint(1, m))]
    else:
        asked = [rng.choice(buses) for _ in range(m if kind == "full" else rng.randint(1, m))]
    print(n, len(asked))
    for b in buses:
        print(b, "R" + str(rng.randint(1, 20)), rng.randint(10, 60))
    print(*asked)
