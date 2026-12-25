import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]


def walk(m, start=1):
    at, k, path = 0, 0, [0]
    for step in range(m - 1):
        k = start if step == 0 else max(1, k + rng.choice((-1, 0, 1, 1) if k < 30 else (-1, 0, 1)))
        at += k
        path.append(at)
    return path


if kind in ("walk", "broken", "two"):
    m = max(2, n - rng.randint(0, n // 3))
    path = walk(m, 2 if kind == "two" else 1)
    stones = set(path)
    free = path[-1] - len(stones) + 1
    while len(stones) < n and free > 0:
        x = rng.randrange(1, path[-1])
        if x not in stones:
            stones.add(x)
            free -= 1
    stones = sorted(stones)
    while len(stones) < n:
        stones.append(stones[-1] + rng.randint(1, 3))
    if kind == "broken":
        stones[-1] += rng.randint(1, 40)
elif kind in ("dense", "full", "gap", "far"):
    if kind == "dense":
        pool = list(range(2, max(n, int(n * 1.6))))
        stones = [0, 1] + sorted(rng.sample(pool, n - 2)) if n > 2 else [0, 1]
    else:
        stones = list(range(n))
        if kind == "gap":
            stones[-1] += n + 5
        if kind == "far":
            stones[-1] = 2147483647
else:
    stones = [0] + sorted(rng.sample(range(1, 4 * n), n - 1))
    if rng.random() < 0.7:
        stones[1] = 1
        stones = sorted(set(stones))
        while len(stones) < n:
            stones.append(stones[-1] + rng.randint(1, 4))
print(len(stones))
print(*stones)
