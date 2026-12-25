import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
small = n <= 60
W = 10**9
if small:
    W = 5
quarter = 90000
def side():
    if kind == "compass":
        return rng.randrange(4) * quarter
    if kind == "same":
        return 0
    if kind == "close":
        return rng.choice((0, 1, 2, 359998, 359999, 179999, 180000, 180001))
    return rng.randrange(360000)
roads = []
if n > 1:
    order = [1] + rng.sample(range(2, n), n - 2) + [n]
    if kind in ("star", "starsame"):
        # many dead ends around one junction, village n behind a long road
        hub = 2
        roads.append((1, hub, 1, 0, 180000))
        roads.append((hub, n, W, 90000, 270000))
        for leaf in range(3, n):
            if len(roads) >= m:
                break
            a = rng.randrange(360000) if kind == "star" else 45000
            roads.append((hub, leaf, rng.randint(1, 3), a, rng.randrange(360000)))
    elif kind == "line":
        for i in range(1, n):
            roads.append((i, i + 1, W, rng.randrange(360000), rng.randrange(360000)))
    elif kind == "straight":
        for i in range(1, n):
            roads.append((i, i + 1, rng.randint(1, W), 0, 180000))
    else:
        for i in range(m):
            if i < n - 1 and kind != "cut":
                u, v = order[i], order[i + 1]
            else:
                u, v = rng.sample(range(1, n + 1), 2)
                if kind == "cut" and n > 2:
                    u, v = rng.sample(range(1, n), 2)
            length = rng.randint(1, W)
            if kind == "turny" and not small:
                length = rng.randint(1, 1000)
            roads.append((u, v, length, side(), side()))
    rng.shuffle(roads)
if small and kind in ("compass", "close"):
    roads = [(u, v, rng.randint(1, 100000), a, b) for u, v, _, a, b in roads]
print(n, len(roads))
for r in roads:
    print(*r)
