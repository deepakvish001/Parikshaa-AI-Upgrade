import random
import sys

# Args: seed n m shape top      random roads; shape is any, tree or chain
#       seed n m MODE top       aimed shapes:
#   detour    the path with the least driving meets long reds, a longer drive wins
#   stroke    every road is reached exactly as its signals turn red
#   cut       junction n has no road, so the answer is -1

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, shape, top = A[1], A[2], A[3], A[4]

if shape in ("detour", "stroke", "cut"):
    if shape == "detour":
        k = rng.randint(20, 200)
        roads = [(1, 2, 1, 1, 0), (2, 3, 1, 1, rng.randint(500000, 1000000))]
        path = [1] + list(range(4, k + 4)) + [3]
        roads += [(path[i], path[i + 1], rng.randint(2, 9), 1, 0) for i in range(len(path) - 1)]
        n = k + 4
        roads.append((3, n, 1, 1, 0))
    elif shape == "stroke":
        roads, clock = [], 0
        for i in range(1, n):
            cycle = rng.randint(2, top)
            while clock and clock % cycle == 0:
                cycle = rng.randint(2, top)
            g = clock % cycle or 1
            r = cycle - g
            start = clock if clock % cycle < g else clock + cycle - clock % cycle
            drive = rng.randint(1, top)
            roads.append((i, i + 1, drive, g, r))
            clock = start + drive
    else:
        roads = [(i, i + 1, rng.randint(1, top), rng.randint(1, top), rng.randint(0, top)) for i in range(1, n - 1)]
    print(n, len(roads))
    rng.shuffle(roads)
    for row in roads:
        print(*row)
    sys.exit()
print(n, m)
roads = []
if shape == "chain":
    roads = [(i, i + 1) for i in range(n - 1, 0, -1)]
elif shape == "tree":
    roads = [(rng.randint(1, i - 1), i) for i in range(2, n + 1)]
while len(roads) < m:
    a, b = rng.sample(range(1, n + 1), 2)
    if shape == "chain" and abs(a - b) > 1:
        b = a - 1 if a > 1 else 2
    roads.append((a, b))
for a, b in roads[:m]:
    print(a, b, rng.randint(1, top), rng.randint(1, top), rng.randint(0, top))
