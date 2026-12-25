import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, d, top, price, kind = A[1], A[2], A[3], A[4], A[5], A[6]
levels = sorted(rng.sample(range(top + 1), min(d, top + 1)))
share = 0.3 if n > 15 else 0.5
height = [rng.choice(levels) if levels and rng.random() < share else -1 for _ in range(n)]
order = perm(n)
for i, x in enumerate(levels):
    if i < n:
        height[order[i] - 1] = x
if n <= 15 and levels:
    # keep the brute small
    limit = 5 if len(levels) <= 4 else 4
    if levels[-1] - levels[0] <= 5:
        limit = 4
    free = [i for i in range(n) if height[i] == -1]
    rng.shuffle(free)
    for i in free[limit:]:
        height[i] = rng.choice(levels)
ramps = []
def put(a, b, up=None, down=None):
    if a != b and len(ramps) < 2000:
        ramps.append((a, b, rng.randint(0, price) if up is None else up, rng.randint(0, price) if down is None else down))
if kind == "random":
    while n > 1 and len(ramps) < m:
        put(*rng.sample(range(1, n + 1), 2))
elif kind == "group":
    # free decks tied together strongly, weak ramps to the built ones
    free = [i + 1 for i in range(n) if height[i] == -1]
    done = [i + 1 for i in range(n) if height[i] != -1]
    for a, b in zip(free, free[1:]):
        if rng.random() < 0.85:
            put(a, b, price, price)
    while free and done and len(ramps) < m:
        a, b = rng.choice(free), rng.choice(done)
        if rng.random() < 0.5:
            a, b = b, a
        put(a, b, rng.randint(0, max(1, price // 3)), rng.randint(0, max(1, price // 3)))
elif kind == "grid":
    wide = max(1, int(n ** 0.5))
    if n > 15:
        height = [-1] * n
        for i, x in enumerate(levels * 2):
            height[rng.randrange(n)] = x
    for i in range(1, n + 1):
        if i % wide and i < n:
            put(i, i + 1)
        if i + wide <= n:
            put(i, i + wide)
elif kind == "path":
    if n > 15:
        height = [-1] * n
        for i, x in enumerate(perm(len(levels))):
            height[i * (n - 1) // max(1, len(levels) - 1)] = levels[x - 1]
    for i in range(1, n):
        put(i, i + 1)
elif kind == "oneway":
    while n > 1 and len(ramps) < m:
        a, b = rng.sample(range(1, n + 1), 2)
        put(a, b, rng.randint(0, price), 0)
elif kind == "huge":
    height = [levels[0] if i % 2 else levels[-1] for i in range(n)]
    for i in range(n // 4):
        height[rng.randrange(n)] = -1
    while len(ramps) < m:
        a, b = rng.sample(range(1, n + 1), 2)
        put(a, b, price, price)
elif kind == "free":
    height = [-1] * n
    if d:
        height[rng.randrange(n)] = levels[0]
    while n > 1 and len(ramps) < m:
        put(*rng.sample(range(1, n + 1), 2))
print(n, len(ramps))
print(*height)
for r in ramps:
    print(*r)
