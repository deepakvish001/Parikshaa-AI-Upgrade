import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind, top = A[1], A[2], A[3], A[4]
odds = {"rare": 0.15, "full": 1.0}.get(kind, 0.5)
gaps = {"holes": 0.3, "broken": 0.5}.get(kind, 0.05 if kind == "rand" else 0.0)


def price():
    if rng.random() < gaps:
        return -1
    if kind == "same":
        return top
    if kind == "free":
        return rng.choice([0, 0, top])
    if kind == "near":
        # all prices nearly the same: the way of pairing decides
        return top - rng.randint(0, max(1, top // 10))
    return rng.randint(0, top)


jars = [[2 * rng.randint(0, 4) + (rng.random() < odds) for _ in range(m)] for _ in range(n)]
right = [[price() for _ in range(m - 1)] for _ in range(n)]
down = [[price() for _ in range(m)] for _ in range(n - 1)]
if kind == "stars":
    # odd huts around odd centres: three or four roads meet in the centre
    for i in range(n):
        for j in range(m):
            centre = (i + 2 * j) % 5 == 0
            jars[i][j] = 1 if centre or rng.random() < 0.7 else 2
            if j + 1 < m:
                right[i][j] = rng.randint(1, max(1, top // 9)) if centre or (i + 2 * j + 2) % 5 == 0 else top
            if i + 1 < n:
                down[i][j] = rng.randint(1, max(1, top // 9)) if centre or (i + 1 + 2 * j) % 5 == 0 else top
elif kind == "ends":
    jars = [[0] * m for _ in range(n)]
    jars[0][0] = jars[n - 1][m - 1] = 999999999
elif kind == "chain":
    # in each row: gaps that grow slowly, so taking the smallest first is bad
    jars = [[1] * m for _ in range(n)]
    right = [[top - 1 if j % 2 else top for j in range(m - 1)] for _ in range(n)]
    down = [[2 * top] * m for _ in range(n - 1)]
if kind not in ("broken", "single") and sum(map(sum, jars)) % 2:
    jars[rng.randint(0, n - 1)][rng.randint(0, m - 1)] += 1
if kind == "single":
    jars = [[2] * m for _ in range(n)]
    jars[n // 2][m // 2] = 1
print(n, m)
for part in (jars, right, down):
    for row in part:
        if row:
            print(*row)
