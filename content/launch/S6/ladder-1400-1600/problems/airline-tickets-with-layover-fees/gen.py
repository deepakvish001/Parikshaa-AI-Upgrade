import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# Args: seed kind n m F P. kind: random, connected, chain (listed backwards); feetrap (the flights with the
# smallest prices change planes at a dear airport); cheaplater (dear direct flights, a cheap long chain is
# better); stale (one hub is offered a better cost thousands of times and has many flights out).
kind, n, m, F, P = A[1], A[2], A[3], A[4], A[5]
if kind in ("feetrap", "cheaplater", "stale"):
    fee = [0] * n
    flights = []
    if kind == "feetrap":
        for a in range(1, n - 1, 2):
            c, b = a + 1, a + 2
            fee[c - 1] = F
            flights += [(a, b, P), (a, c, 1), (c, b, 1)]
    elif kind == "cheaplater":
        flights = [(1, v, P) for v in range(2, n + 1)] + [(v - 1, v, 1) for v in range(2, n + 1)]
    else:
        k = n // 3
        hub = k + 2
        for i in range(2, k + 2):
            flights += [(1, i, i), (i, hub, P - 2 * i)]
        flights += [(hub, v, rng.randint(1, 100)) for v in range(hub + 1, n + 1)]
    rng.shuffle(flights)
    print(n, len(flights))
    print(*fee)
    for x in flights:
        print(*x)
    sys.exit()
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
