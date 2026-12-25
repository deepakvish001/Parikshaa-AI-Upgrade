import random
import sys

# Modes (Args: seed mode):
#   lone: one house is far away, so one cousin serves only that house
#   together: one short loop holds every house and splitting it costs more
#   home: rides back home differ a lot between houses
#   far: every ride is close to 10^6
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode, n = A[1], 14
    lo, hi = (999000, 1000000) if mode == "far" else (1000, 2000)
    t = [[0 if i == j else rng.randint(lo, hi) for j in range(n + 1)] for i in range(n + 1)]
    if mode == "lone":
        x = rng.randint(1, n)
        for a in range(n + 1):
            if a != x:
                t[a][x] = rng.randint(400000, 500000)
                t[x][a] = rng.randint(400000, 500000)
    elif mode == "together":
        t = [[0 if i == j else rng.randint(500000, 1000000) for j in range(n + 1)] for i in range(n + 1)]
        route = [0] + rng.sample(range(1, n + 1), n) + [0]
        for a, b in zip(route, route[1:]):
            t[a][b] = rng.randint(1, 100)
    elif mode == "home":
        for a in range(1, n + 1):
            t[a][0] = rng.randint(1, 100000)
    print(n)
    for row in t:
        print(*row)
    sys.exit()

n, top = A[1], A[2]
print(n)
for i in range(n + 1):
    print(*[0 if i == j else rng.randint(max(1, top // A[3]), top) for j in range(n + 1)])
