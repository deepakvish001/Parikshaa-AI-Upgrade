import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, n = A[1], A[2]
if kind in ("tight", "exact"):
    a = rng.randint(1, 5)
    b = a if kind == "exact" else a + 1
elif kind in ("all", "far"):
    a, b = 1, 10**9
else:
    a = rng.randint(1, 5)
    b = a + rng.randint(1, 8)
if kind == "far":
    come = [i + 1 for i in range(n)]
    go = [n + 5 + i for i in range(n)]
elif kind == "all":
    come = sorted(rng.sample(range(1, 3 * n + 1), n))
    go = sorted(rng.sample(range(3 * n + 2, 8 * n + 8), n))
elif kind == "comb":
    a, b = 2, 2 * n + 2
    come = [2 * i + 1 for i in range(n)]
    go = [2 * i + 3 for i in range(n)]
    for i in range(n // 2, n):
        go[i] += 1
else:
    gap = rng.choice([1, 2, 3]) if kind != "sparse" else 2 * b
    at = rng.randint(1, 5) if kind != "big" else 10**9 - 3 * n - 40
    come = []
    for i in range(n):
        come.append(at)
        at += rng.randint(1, gap)
    used = set()
    go = []
    for t in come:
        delays = [a, b] if kind == "edge" else [rng.randint(a, b) for _ in range(6)]
        delays += list(range(a, min(b, a + 40) + 1))
        for d in delays:
            if t + d not in used:
                break
        else:
            d = b
            while t + d in used:
                d += 1
        used.add(t + d)
        go.append(t + d)
    go.sort()
    if kind == "broken":
        k = rng.randrange(n)
        new = go[k] + rng.choice([-1, 1]) * rng.randint(1, b + 2)
        if new >= 1 and new not in used:
            go[k] = new
            go.sort()
print(n, a, b)
print(*come)
print(*go)
