# Args: seed n s lo hi | seed mode. Modes: crowd (all like each other, table size cuts), path (a chain where
# the best pair is in the middle), groups (liking groups one larger than a table), sour (mostly dislikes).
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    n = 14
    s = {"crowd": 3, "path": 2, "groups": 4, "sour": 5}[A[1]]
    order = list(range(n))
    rng.shuffle(order)
    like = [[0] * n for _ in range(n)]
    for i in range(n):
        for j in range(i + 1, n):
            x, y = order[i], order[j]
            if A[1] == "crowd":
                v = rng.randint(500, 1000)
            elif A[1] == "path":
                v = -1000
                if j == i + 1:
                    v = 1000 if i % 3 == 1 else rng.randint(600, 900)
            elif A[1] == "groups":
                v = rng.randint(800, 1000) if i // 5 == j // 5 else rng.randint(-100, 50)
            else:
                v = rng.randint(1, 1000) if rng.random() < 0.2 else rng.randint(-1000, -1)
            like[x][y] = like[y][x] = v
    print(n, s)
    for row in like:
        print(*row)
    sys.exit()

n, s, lo, hi = A[1], A[2], A[3], A[4]
like = [[0] * n for _ in range(n)]
for i in range(n):
    for j in range(i + 1, n):
        like[i][j] = like[j][i] = rng.randint(lo, hi)
print(n, s)
for row in like:
    print(*row)
