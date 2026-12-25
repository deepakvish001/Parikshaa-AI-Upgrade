import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
names = list(range(1, n + 1))
rng.shuffle(names)
names.remove(1)
names.insert(rng.randrange(n), 1)
top = 10**9
T = top if kind in ("big", "staropen", "deep", "chain", "hub") else rng.randint(1, 3 * m + 3)
def span():
    a = rng.randint(0, T - 1)
    b = rng.randint(0, T - 1)
    a, b = min(a, b), max(a, b) + 1
    return a, b
tubes = []
if kind == "chain":
    for i in range(min(n - 1, m)):
        a = rng.randint(0, T // 4)
        tubes.append((names[i], names[i + 1], a, T - rng.randint(0, T // 4)))
    while len(tubes) < m:
        x = rng.randrange(n)
        tubes.append((1, names[x], *span()))
elif kind == "deep":
    half = m // 2
    for i in range(min(n - 1, half)):
        tubes.append((names[i + 1], names[i], 0, T))
    step = T // (m + 1)
    for i in range(m - len(tubes)):
        tubes.append((1, 1, i * step, i * step + 1 + rng.randrange(step)))
elif kind == "staropen":
    others = [x for x in names if x != 1]
    half = min(len(others), m // 2)
    for i in range(half):
        tubes.append((1, others[i], 0, T))
    step = T // (m + 1)
    for i in range(m - half):
        a = i * step
        tubes.append((rng.choice(others), rng.choice(others), a, a + 1 + rng.randrange(step)))
elif kind == "hub":
    hub = rng.choice([x for x in names if x != 1])
    for i in range(m):
        if i % 50 == 0:
            tubes.append((1, hub, *span()))
        else:
            tubes.append((hub, rng.randint(1, n), *span()))
else:
    for i in range(m):
        u, v = rng.randint(1, n), rng.randint(1, n)
        if rng.random() < 0.3:
            u = 1
        a, b = span()
        if kind == "full":
            a, b = 0, T
        elif kind == "short":
            b = a + 1
        elif kind == "touch":
            a = rng.randrange(0, T, max(1, T // 3))
            b = min(T, a + max(1, T // 3))
        tubes.append((u, v, a, b))
rng.shuffle(tubes) if kind not in ("deep",) else None
print(n, len(tubes), T)
for t in tubes:
    print(*t)
