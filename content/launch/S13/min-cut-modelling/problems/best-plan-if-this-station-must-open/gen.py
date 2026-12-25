import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, m, top, kind = A[1], A[2], A[3], A[4]
value = [rng.randint(-top, top) for _ in range(n)]
order = perm(n)
needs = []
if kind == "dag":
    while len(needs) < m:
        a, b = sorted(rng.sample(range(n), 2))
        needs.append((order[a], order[b]))
elif kind == "random":
    while len(needs) < m:
        needs.append(tuple(rng.sample(range(1, n + 1), 2)))
elif kind == "two":
    # earners on the left, costly stations on the right
    half = n // 2
    for i in range(n):
        value[i] = rng.randint(1, top) if i < half else -rng.randint(1, top)
    while len(needs) < m:
        needs.append((rng.randint(1, half), rng.randint(half + 1, n)))
elif kind in ("layers", "deep", "narrow"):
    rows = {"layers": 4, "deep": max(2, n // 6), "narrow": max(2, n // 3)}[kind]
    wide = max(1, n // rows)
    while len(needs) < m:
        u = rng.randint(1, n)
        r = (u - 1) // wide
        if (r + 1) * wide >= n:
            if n <= wide:
                break
            continue
        needs.append((u, rng.randint((r + 1) * wide + 1, min(n, (r + 2) * wide))))
    for i in range(n):
        r = i // wide / max(1, rows - 1)
        value[i] = rng.randint(int(-top * r), int(top * (1 - min(1, r))))
elif kind == "chain":
    needs = [(order[i], order[i + 1]) for i in range(n - 1)]
elif kind == "loops":
    size = max(2, min(5, n))
    for i in range(0, n - size + 1, size):
        for j in range(size):
            needs.append((order[i + j], order[i + (j + 1) % size]))
    while len(needs) < m:
        a, b = sorted(rng.sample(range(n), 2))
        needs.append((order[a], order[b]))
elif kind == "shared":
    # many small earners need one costly station
    value = [rng.randint(1, max(1, top // 3)) for _ in range(n)]
    for h in range(0, n, 5):
        value[h] = -top
        for j in range(h + 1, min(n, h + 5)):
            needs.append((j + 1, h + 1))
        if h >= 5 and rng.random() < 0.6:
            needs.append((h + 1, h - 4) if rng.random() < 0.5 else (h - 4, h + 1))
if kind == "chain" and m == 1:
    value = [top if i % 2 else -top for i in range(n)]
if kind == "two" and m == 0:
    needs = []
print(n, len(needs))
print(*value)
for u, w in needs:
    print(u, w)
