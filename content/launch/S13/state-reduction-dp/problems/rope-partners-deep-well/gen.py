import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, line, kind = A[1], A[2], A[3], A[4]
if line == "same":
    depth = [rng.randint(1, 10**6)] * n
elif line == "tiny":
    depth = [rng.randint(1, 4) for _ in range(n)]
elif line == "steps":
    depth = [(i + 1) * (10**6 // n) for i in range(n)]
elif line == "small":
    depth = [rng.randint(1, 3 * n) for _ in range(n)]
elif line == "deep":
    depth = [10**6 - rng.randint(0, 3) for _ in range(n)]
elif line == "clumps":
    # groups of near depths with wide gaps between them
    depth = [min(10**6, rng.randint(1, max(1, n // 5)) * (10**6 // max(1, n // 5)) - rng.randint(0, 9)) for _ in range(n)]
    depth = [max(1, d) for d in depth]
elif line == "two-gaps":
    # gaps between pairs are small and large in turn
    depth, d = [], 1
    for i in range(n):
        depth.append(min(10**6, d))
        d += rng.randint(0, 1) if i % 2 == 0 else rng.choice([1, 2, 30])
else:
    depth = [rng.randint(1, 10**6) for _ in range(n)]
rng.shuffle(depth)
order = sorted(range(1, n + 1), key=lambda i: depth[i - 1])
foe = {}
half = n // 2
start = list(range(half))
if kind == "all":
    rng.shuffle(start)
print(n, q)
print(*depth)
for j in range(q):
    if kind in ("all", "row") and j < half:
        a = 2 * start[j]
        b = a + 1
    elif kind == "far":
        a, b = rng.sample(range(n), 2)
    elif kind == "one":
        a = 2 * (half // 2)
        b = a + 1
    elif kind == "near" and n > 2:
        a = rng.randrange(n - 1)
        b = min(n - 1, a + rng.choice([1, 1, 1, 2, 3]))
    elif kind == "mix" and n > 2 and rng.random() < 0.35:
        a, b = rng.sample(range(max(0, n // 2 - 4), min(n, n // 2 + 4)), 2)
    elif kind == "end":
        a = 2 * rng.choice([0, half - 1, half // 2])
        b = a + 1
    else:
        a = 2 * rng.randrange(half)
        b = a + 1
    x, y = order[a], order[b]
    # somebody who is in another quarrel must make peace first
    if foe.get(x) != y and (x in foe or y in foe):
        if x not in foe:
            x = y
        y = foe[x]
    if foe.get(x) == y:
        del foe[x], foe[y]
    else:
        foe[x], foe[y] = y, x
    if rng.random() < 0.5:
        x, y = y, x
    print(x, y)
