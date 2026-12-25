import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Extra modes (the fifth argument; n airports, q trips, m is ignored):
# "detour": the route with the smallest largest leg is not the best one; "oneway": many trips against the legs;
# "one-big": one huge leg first, last or in the middle; "two-big": two huge legs, the tanker covers only one.
if A[4] in ("detour", "oneway", "one-big", "two-big"):
    n, q, mode = A[1], A[3], A[4]
    rows, trips = [], []
    if mode == "detour":
        hub, free = 1, 2
        hubs = [1]
        while free + 2 <= n:
            x, y, z = free, free + 1, free + 2
            rows += [(hub, x, rng.randint(1, 100)), (x, z, 10**9 - rng.randint(0, 99))]
            rows += [(hub, y, rng.randint(500, 600)), (y, z, rng.randint(500, 600))]
            hub, free = z, z + 1
            hubs.append(z)
        for _ in range(q):
            i = rng.randrange(len(hubs) - 1)
            j = i + 1 if rng.random() < 0.8 else rng.randrange(i + 1, len(hubs))
            trips.append((hubs[i], hubs[j]))
    elif mode == "oneway":
        rows = [(i, i + 1, rng.randint(1, 10**9)) for i in range(1, n)]
        for _ in range(q):
            a, b = rng.randint(1, n), rng.randint(1, n)
            trips.append((a, a if rng.random() < 0.1 else b))
    else:
        size = 5
        ends = []
        for c in range(n // size):
            first = c * size + 1
            big = rng.sample(range(size - 1), 1 if mode == "one-big" else 2)
            if mode == "one-big":
                big = [(0, size - 1 - 1, 1)[c % 3]]
            for i in range(size - 1):
                w = 10**9 - rng.randint(0, 10**6) if i in big else rng.randint(1, 1000)
                rows.append((first + i, first + i + 1, w))
            ends.append((first, first + size - 1))
        trips = [rng.choice(ends) for _ in range(q)]
    rng.shuffle(rows)
    print(n, len(rows), q)
    for r in rows + trips:
        print(*r)
    sys.exit()

n, m, q, top = A[1], A[2], A[3], A[4]
rows = []
for i in range(m):
    if top == 0 and i < n - 1:
        rows.append((i + 1, i + 2, 1000000 + i))
    elif top == 0:
        u = rng.randint(1, n - 1)
        rows.append((u, rng.randint(1, u), rng.randint(1, 10**9)))
    else:
        rows.append((rng.randint(1, n), rng.randint(1, n), rng.randint(1, top)))
print(n, m, q)
for r in rows:
    print(*r)
for _ in range(q):
    if top == 0:
        print(rng.randint(1, 5), n - rng.randint(0, 4))
    else:
        print(rng.randint(1, n), rng.randint(1, n))
