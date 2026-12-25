import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


kind, n, m, F, P = A[1], A[2], A[3], A[4], A[5]
if kind == "random":
    flights = [(rng.randint(1, n), rng.randint(1, n), rng.randint(1, P)) for _ in range(m)]
elif kind == "connected":
    flights = [(rng.randint(1, v - 1), v, rng.randint(1, P)) for v in range(2, n + 1)]
    while len(flights) < m:
        flights.append((rng.randint(1, n), rng.randint(1, n), rng.randint(1, P)))
    rng.shuffle(flights)
else:
    flights = [(v - 1, v, rng.randint(1, P)) for v in range(n, 1, -1)]
print(n, len(flights))
print(*arr(n, 0, F))
for x in flights:
    print(*x)
