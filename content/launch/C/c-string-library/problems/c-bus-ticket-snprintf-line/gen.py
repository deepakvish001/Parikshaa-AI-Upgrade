import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, k, kind = A[1], A[2], A[3]
up = "ABCDEFGH"
print(q)
for t in range(q):
    name = rng.choice(up) + "a" * rng.randint(0, 4)
    seat = rng.choice([1, 7, 9, 10, 99, 100, 999, rng.randint(1, 999)])
    if kind == "short":
        n = rng.randint(1, k)
        stops = [rng.choice(up) * rng.randint(1, 3) for _ in range(n)]
    elif kind in ("many", "wide"):
        n = k
        stops = [rng.choice(up) for _ in range(n)]
    else:
        n = rng.randint(1, k)
        stops = [rng.choice(up) + "u" * rng.randint(0, 9) for _ in range(n)]
    total = len("%02d %s: %s" % (seat, name, ">".join(stops)))
    if kind == "exact":
        size = max(1, total + rng.choice([-1, 0, 1, 2]))
    elif kind == "tiny":
        size = rng.randint(1, 6)
    elif kind == "many":
        size = rng.choice([1, 8, 20, 100])
    elif kind == "wide":
        size = min(100000, total + 1)
    else:
        size = rng.randint(1, min(100000, total + 4))
    size = min(size, max(1, 200000 // q))
    print(size, seat, n, name, *stops)
