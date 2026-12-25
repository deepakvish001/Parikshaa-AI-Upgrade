import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


kind = A[3]
r, c = A[1], A[2]
top = 3 if max(r, c) <= 3 else 1000
if kind == "chain":
    # support is a staircase path: everything forced although half used
    cap = [[0] * c for _ in range(r)]
    x = [[0] * c for _ in range(r)]
    i = j = 0
    while True:
        cap[i][j] = top
        x[i][j] = rng.randint(1, top - 1)
        if i == r - 1 and j == c - 1:
            break
        if j == c - 1 or (i < r - 1 and i <= j):
            i += 1
        else:
            j += 1
elif kind == "ring":
    # one long loop: every used cell is free
    k = min(r, c)
    p, q = perm(r), perm(c)
    cap = [[0] * c for _ in range(r)]
    x = [[0] * c for _ in range(r)]
    for t in range(k):
        for a, b in ((t, t), (t, (t + 1) % k)):
            cap[p[a] - 1][q[b] - 1] = top
            x[p[a] - 1][q[b] - 1] = top // 2
elif kind == "full":
    cap = [[1000] * c for _ in range(r)]
    x = [[rng.choice([0, 1000, 1000, 500]) for _ in range(c)] for _ in range(r)]
elif kind == "tight":
    cap = [[rng.randint(0, top) for _ in range(c)] for _ in range(r)]
    x = [[cap[i][j] if i + j < (r + c) // 2 else 0 for j in range(c)] for i in range(r)]
else:
    cap = [[rng.choice([0, 1, top, rng.randint(0, top)]) for _ in range(c)] for _ in range(r)]
    x = [[rng.choice([0, cap[i][j], rng.randint(0, cap[i][j])]) for j in range(c)] for i in range(r)]
rn = [sum(row) for row in x]
cn = [sum(x[i][j] for i in range(r)) for j in range(c)]
if kind == "shifted":
    a = rng.randrange(r)
    b = rng.randrange(r)
    if rn[a] > 0:
        rn[a] -= 1
        rn[b] += 1
if kind == "uneven":
    rn[rng.randrange(r)] += 1
print(r, c)
print(*rn)
print(*cn)
for row in cap:
    print(*row)
