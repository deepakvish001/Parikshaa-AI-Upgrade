import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, q, kind, k = A[1], A[2], A[3], A[4], A[5]
roads = set()


def add(a, b):
    if a != b:
        roads.add((min(a, b), max(a, b)))


most = n * (n - 1) // 2
m = min(m, most)
hubs = []
if kind in ("star", "starall"):
    for i in range(2, n + 1):
        add(1, i)
    hubs = [1]
    while len(roads) < m:
        add(rng.randint(2, n), rng.randint(2, n))
elif kind == "twohubs":
    hubs = [1, 2]
    add(1, 2)
    for i in range(3, n + 1):
        if len(roads) + 2 > m:
            break
        add(1, i)
        add(2, i)
elif kind == "bipart":
    side = max(1, min(n // 2, int(m ** 0.5)))
    hubs = list(range(1, side + 1))
    for a in hubs:
        for b in range(side + 1, 2 * side + 1):
            if b <= n:
                add(a, b)
elif kind == "path":
    for i in range(1, n):
        add(i, i + 1)
else:
    while len(roads) < m:
        add(rng.randint(1, n), rng.randint(1, n))
    hubs = [1]
if not roads:
    add(1, 2)
label = perm(n)
roads = list(roads)
rng.shuffle(roads)
party = [rng.randint(1, k) for _ in range(n)]
print(n, len(roads), q)
print(*party)
for a, b in roads:
    if rng.random() < 0.5:
        a, b = b, a
    print(label[a - 1], label[b - 1])
for i in range(q):
    if hubs and (kind == "starall" or rng.random() < 0.5):
        v = label[rng.choice(hubs) - 1]
    else:
        v = rng.randint(1, n)
    print(v, rng.randint(1, k))
