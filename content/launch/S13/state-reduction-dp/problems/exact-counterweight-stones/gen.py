import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top, kind, much = A[1], A[2], A[3], A[4]
stones = []
target = None
if kind == "pair":
    # the best kind and a poor kind that is one kilogram lighter
    stones = [(top, 1000, much), (top - 1, rng.randint(0, 5), much)]
    target = top * rng.randint(much // 4 + top, much // 2 + top) + rng.randint(1, 3)
elif kind == "pair-up":
    # the lighter one is best, only the heavier one can fill the end
    stones = [(top - 1, 1000, much), (top, 1, much)]
    target = (top - 1) * rng.randint(much // 4 + top, much // 2 + top) - rng.randint(1, 3)
elif kind == "scarce":
    # the filling stones are few, so several kinds must work together
    stones = [(top, 1000, much)]
    for d in range(1, n):
        stones.append((max(1, top - d), rng.randint(0, 900 - d), rng.randint(1, max(2, top // (2 * d)))))
    target = top * rng.randint(much // 4 + top, much // 2 + top) + rng.randint(1, top - 1)
elif kind == "largest":
    stones = [(1, 1000, 10**12)]
    target = 10**12
elif kind == "even":
    stones = [(2 * rng.randint(1, top // 2), rng.randint(0, 1000), rng.randint(1, much)) for _ in range(n)]
elif kind == "ties":
    per = rng.randint(1, 1000 // top)
    for _ in range(n):
        w = rng.randint(1, top)
        stones.append((w, w * per, rng.randint(1, much)))
elif kind == "nearly":
    for _ in range(n):
        w = rng.randint(1, top)
        stones.append((w, min(1000, w * (900 // top) + rng.randint(0, 2)), rng.randint(1, much)))
elif kind == "heavy":
    stones = [(rng.randint(max(1, top - 8), top), rng.randint(0, 1000), rng.randint(1, much)) for _ in range(n)]
elif kind == "one-weight":
    stones = [(top, rng.randint(0, 1000), rng.randint(1, much)) for _ in range(n)]
elif kind == "strong":
    stones = [(rng.randint(1, top), 1000 - rng.randint(0, 1), rng.randint(1, much)) for _ in range(n)]
elif kind == "zero":
    stones = [(rng.randint(1, top), 0, rng.randint(1, much)) for _ in range(n)]
else:
    stones = [(rng.randint(1, top), rng.randint(0, min(1000, 12 * top)), rng.randint(1, much)) for _ in range(n)]
every = sum(w * c for w, s, c in stones)
if kind == "over":
    target = every + 1
elif kind == "all":
    target = every
elif kind == "all-but":
    target = max(1, every - rng.randint(1, 2 * top))
elif target is None:
    if rng.random() < 0.6:
        target = sum(w * rng.randint(0, c) for w, s, c in stones)
    else:
        target = rng.randint(1, every)
    if kind == "even":
        target |= 1
target = max(1, min(target, 10**12))
rng.shuffle(stones)
n = len(stones)
print(n, target)
for s in stones:
    print(*s)
