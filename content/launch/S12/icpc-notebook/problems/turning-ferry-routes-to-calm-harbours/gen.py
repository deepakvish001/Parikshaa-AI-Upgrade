import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, kind = A[1], A[2], A[3]
if n < 2:
    m = 0
print(n, m)
if kind == "zero":
    w = [0] * n
elif kind == "heavy":
    w = [1000] * n
elif kind == "mixed":
    w = [rng.choice([0, 1, 1000]) for _ in range(n)]
else:
    w = [rng.randint(0, 20) for _ in range(n)]
print(*w)
order = perm(n)
for j in range(m):
    u = rng.randrange(n)
    v = (u + rng.randrange(1, n)) % n
    c = rng.randint(0, 40)
    if kind == "chain":
        u = j % (n - 1)
        v = u + 1
        c = rng.randint(0, 3)
    elif kind == "star":
        u, v = 0, 1 + j % (n - 1)
    elif kind == "heavy":
        c = rng.randint(0, 10**6)
    elif kind == "dear":
        c = 10**6
    elif kind == "free":
        c = 0
    elif kind == "oneway":
        u, v = sorted((u, v))
        if u == v:
            v = u + 1
    elif kind == "pair":
        u, v = 0, 1
    elif kind == "mixed":
        c = rng.randint(0, 3000)
    print(order[u], order[v], c)
