import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


kind = A[3]
k, m = A[1], A[2]
top = 12 if k <= 8 else 1000
minutes = [rng.choice([0, 1, top, rng.randint(1, top), rng.randint(1, top)]) for _ in range(m)]
rows = [["0"] * m for _ in range(k)]
if kind == "nested":
    for i in range(k):
        for j in range(min(i + 1, m)):
            rows[i][j] = "1"
    minutes = [min(top, 1 + j * j // 2) for j in range(m)]
elif kind == "blocks":
    for i in range(k):
        g = rng.randrange(min(m, k, 12))
        for j in range(m):
            if j % min(m, k, 12) == g:
                rows[i][j] = "1"
    minutes = [rng.randint(1, top) for _ in range(m)]
elif kind == "path":
    p, q = perm(k), perm(m)
    for i in range(k):
        for j in (i, i + 1):
            if j < m:
                rows[p[i] - 1][q[j] - 1] = "1"
    minutes = [rng.choice([1, top // 3 + 1, top]) for _ in range(m)]
elif kind == "full":
    rows = [["1"] * m for _ in range(k)]
    minutes = [top] * m
else:
    density = {"sparse": 0.12, "dense": 0.7, "mid": 0.35}[kind]
    rows = [["1" if rng.random() < density else "0" for _ in range(m)] for _ in range(k)]
print(k, m)
print(*minutes)
for row in rows:
    print("".join(row))
