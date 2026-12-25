import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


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


kind = A[1]
n = A[2]
m = A[3]
bits = A[4]
top = A[5]
full = (1 << bits) - 1
rows = []
price = [rng.randint(1, top) for _ in range(bits)]
fare = rng.randint(0, top)
need = [rng.randint(0, full) for _ in range(n)]
if kind in ("random", "cheapfly", "dear", "walk", "nofare"):
    e = edges(n, m, False)
    rows = [(u, v, rng.randint(1, top)) for u, v in e]
    if kind == "cheapfly":
        fare = rng.randint(0, 2)
    if kind == "nofare":
        fare = 0
    if kind == "dear":
        fare = 10**9 if top > 1000 else 20 * top
    if kind == "walk":
        price = [20 * top if top < 10**6 else 10**9 for _ in range(bits)]
        need[n - 1] = full
elif kind == "stairs":
    # short walks make ladders: each flight needs only one new fitting after a walk
    need = [rng.choice([0, 1 << rng.randrange(bits), full]) for _ in range(n)]
    need[0] = 0
    need[n - 1] = full
    fare = 1
    price = [rng.randint(top // 2 + 1, top) for _ in range(bits)]
    rows = [(i, i + 1, rng.randint(1, max(1, top // 3))) for i in range(1, n - 1) if rng.random() < 0.7]
elif kind == "rich":
    # village 1 carries everything, so flying anywhere is only the fare
    need[0] = full
    fare = top
    rows = [(i, i + 1, top) for i in range(1, n)]
elif kind == "relay":
    # fly to a village that is a short walk from the goal and needs nothing
    need = [full] * n
    need[0] = 0
    mid = rng.randint(2, n - 1)
    need[mid - 1] = 0
    fare = 1
    price = [top] * bits
    rows = [(mid, n, rng.randint(1, max(1, top // 2)))]
    rows += [(u, v, min(10**9, 2 * top)) for u, v in edges(n, min(m, n), False)]
    rows = rows[: 20000]
rng.shuffle(rows)
print(n, len(rows), bits, fare)
print(*price)
print(*need)
for r in rows:
    print(*r)
