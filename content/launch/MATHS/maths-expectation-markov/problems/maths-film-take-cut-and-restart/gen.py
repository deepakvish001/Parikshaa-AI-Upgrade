import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind, r = A[1], A[2], A[3]
pairs = set()
t = arr(n - 1, 1, 1000)
if kind == "traps":
    k = min(20, (n - 1) // 2)
    spoiled = set()
    v = 1
    for i in range(k):
        pairs.add((v, v + 1))
        pairs.add((v, n - 1 - i))
        spoiled.add(n - 1 - i)
        v += 1
    while v + 1 <= n - 1 - k:
        pairs.add((v, v + 1))
        v += 1
    pairs.add((v, n))
    t = arr(n - 1, 1, 30)
elif kind == "slow":
    for i in range(1, n - 1):
        pairs.add((i, i + 1))
    pairs.add((1, n))
    pairs.add((n - 1, n))
    t = [rng.randint(1, 5)] + arr(n - 2, 900, 1000)
elif kind == "rare":
    ruin = n - 1
    k = min(22, n - 2)
    for i in range(1, k + 1):
        pairs.add((i, i + 1))
        if ruin > i + 1:
            pairs.add((i, ruin))
    for i in range(k + 1, n - 2):
        pairs.add((i, i + 1))
    pairs.add((max(1, min(n - 2, max(k + 1, n - 2))), n))
    t = arr(n - 1, 1, 20)
elif kind == "path":
    for i in range(1, n):
        pairs.add((i, i + 1))
elif kind == "star":
    for i in range(2, n):
        pairs.add((1, i))
        if i % 3 == 0:
            pairs.add((i, n))
    pairs.add((1, n))
else:
    for i in range(1, n - 1):
        if i == 1 or rng.random() < 0.9:
            pairs.add((i, i + 1 if rng.random() < 0.5 else rng.randint(i + 1, min(n, i + 5))))
    extra = min(2 * n, 50000 - len(pairs))
    for _ in range(extra):
        i = rng.randint(1, n - 1)
        pairs.add((i, rng.randint(i + 1, min(n, i + 8))))
    near = {1}
    for i, j in sorted(pairs):
        if i in near:
            near.add(j)
    if n not in near:
        pairs.add((max(near), n))
    if kind == "mixed":
        t = [rng.choice((1, 2, 1000)) for _ in range(n - 1)]
pairs = list(pairs)
rng.shuffle(pairs)
if kind in ("random", "mixed") and n > 100:
    # a large random set must keep a fair chance of success
    have = {i for i, _ in pairs}
    for i in range(1, n):
        if i not in have:
            pairs.append((i, i + 1))
print(n, len(pairs), r)
print(*t)
for i, j in pairs:
    print(i, j)
