import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


def edges(n, m, connected=False, directed=False):
    # m different edges on nodes 1..n, no self loops
    seen, out = set(), []
    if connected:
        p = list(range(1, n + 1))
        rng.shuffle(p)
        for i in range(1, n):
            u, v = p[i], p[rng.randint(0, i - 1)]
            seen.add((u, v) if directed else (min(u, v), max(u, v)))
            out.append((u, v))
    top = n * (n - 1) if directed else n * (n - 1) // 2
    m = min(m, top)
    while len(out) < m:
        u, v = rng.randint(1, n), rng.randint(1, n)
        key = (u, v) if directed else (min(u, v), max(u, v))
        if u == v or key in seen:
            continue
        seen.add(key)
        out.append((u, v))
    rng.shuffle(out)
    return out


n, m, kinds, shape = A[1], A[2], A[3], A[4]
food = [rng.randint(1, kinds) for _ in range(n)]
lanes = []
def rnd():
    a = rng.randint(1, n)
    b = rng.randint(1, n - 1)
    if b >= a:
        b += 1
    return (a, b)
if n == 1:
    m = 0
if shape == "random":
    lanes = [rnd() for _ in range(m)]
elif shape == "allkinds":
    food = perm(n)
    kinds = n
    lanes = edges(n, max(m, n - 1), True, False)[:max(m, n - 1)]
elif shape == "grow":
    food = perm(n)
    kinds = n
    lanes = [(i + 1, i) for i in range(1, n)]
    m = n - 1
elif shape == "growback":
    food = perm(n)
    kinds = n
    lanes = [(i, i + 1) for i in range(1, n)]
elif shape == "missing":
    kinds = max(2, kinds)
    food = [rng.randint(1, kinds - 1) for _ in range(n)]
    lanes = [rnd() for _ in range(m)]
elif shape == "islands":
    half = n // 2
    kinds = max(2, kinds)
    cut = kinds // 2
    food = [rng.randint(1, cut) if i < half else rng.randint(cut + 1, kinds) for i in range(n)]
    for i in range(cut):
        food[i % max(1, half)] = i + 1
    for i in range(cut, kinds):
        food[half + (i - cut) % (n - half)] = i + 1
    for _ in range(m):
        lo, hi = (1, half) if rng.random() < 0.5 else (half + 1, n)
        if hi > lo:
            a, b = rng.sample(range(lo, hi + 1), 2)
            lanes.append((a, b))
    if rng.random() < 0.5:
        lanes.append((1, n))
elif shape == "repeat":
    lanes = [(1, 2)] * (m // 2) + [(i, i + 1) for i in range(2, min(n, m - m // 2 + 2))]
elif shape == "last":
    kinds = max(2, kinds)
    food = [rng.randint(1, kinds - 1) for _ in range(n)]
    food[n - 1] = kinds
    for i in range(kinds - 1):
        food[i % (n - 1)] = i + 1
    lanes = [(i, i + 1) for i in range(1, n)]
else:
    lanes = [(1, i) for i in range(2, n + 1)]
if kinds > n:
    kinds = n
food = [min(x, kinds) for x in food]
print(n, kinds, len(lanes))
print(*food)
for a, b in lanes:
    print(a, b)
