import random
import sys

# Modes (Args: seed mode):
#   path: one hidden one-way route of short hops, the way back is long
#   far: every time is close to 10^6, so the total is about 14 * 10^6
#   home: the cheapest route ends at a net with a very long way back to the jetty
#   greedy: a short hop leads to a corner that is expensive to leave
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode, n = A[1], 14
    lo, hi = (999000, 1000000) if mode == "far" else (500000, 1000000)
    t = [[0 if i == j else rng.randint(lo, hi) for j in range(n + 1)] for i in range(n + 1)]
    route = [0] + rng.sample(range(1, n + 1), n)
    if mode in ("path", "home"):
        for a, b in zip(route, route[1:]):
            t[a][b] = rng.randint(1, 1000)
    if mode == "home":
        for a in range(1, n + 1):
            t[a][0] = rng.randint(1, 1000)
        t[route[-1]][0] = 1000000
    if mode == "greedy":
        for a, b in zip(route, route[1:]):
            t[a][b] = rng.randint(2000, 3000)
        for i in range(n - 1):
            t[route[i]][route[i + 2]] = rng.randint(1, 100)
    print(n)
    for row in t:
        print(*row)
    sys.exit()

n, top = A[1], A[2]
print(n)
for i in range(n + 1):
    print(*[0 if i == j else rng.randint(1, top) for j in range(n + 1)])
