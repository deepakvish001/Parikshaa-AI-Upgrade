import random
import sys

# Args: seed v mode kk. mode: rand (kk = largest k), ring, dense, parallel (several
# buttons per pair, cheapest first), blocked (parity rules out k), detour (a cheap
# two screen cycle away from the goal).
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

v, mode, kk = A[1], A[2], A[3]
es = []
if mode == "ring":
    es = [(i, i % v + 1, rng.randint(900000, 10**6)) for i in range(1, v + 1)]
    k = kk - (kk % v) + v - 1
elif mode == "dense":
    es = [(i, j, rng.randint(900000, 10**6)) for i in range(1, v + 1) for j in range(1, v + 1)]
    k = kk
elif mode == "parallel":
    for i in range(1, v + 1):
        low = rng.randint(1000, 500000)
        es.append((i, i % v + 1, low))
        es += [(i, i % v + 1, low + rng.randint(1, 500000)) for _ in range(3)]
    k = kk - (kk % v) + v - 1
elif mode == "blocked":
    for i in range(1, v + 1):
        for j in range(1, v + 1):
            if (i + j) % 2:
                es.append((i, j, rng.randint(900000, 10**6)))
    k = kk - kk % 2 + (v % 2)
elif mode == "detour":
    mid = list(range(2, v))
    rng.shuffle(mid)
    x, y, road = mid[0], mid[1], [1] + mid[2:] + [v]
    es = [(a, b, rng.randint(900, 1000)) for a, b in zip(road, road[1:])]
    es += [(1, 1, rng.randint(500, 600)), (v, v, rng.randint(500, 600))]
    es += [(1, x, 10**6), (x, y, rng.randint(1, 3)), (y, x, rng.randint(1, 3)), (x, 1, 10**6)]
    k = kk - rng.randint(0, 5)
else:
    m = rng.randint(v, 3 * v)
    es = [(rng.randint(1, v), rng.randint(1, v), rng.randint(1, 30)) for _ in range(m)]
    k = rng.randint(1, kk)
print(v, len(es), k)
for t in es:
    print(*t)
