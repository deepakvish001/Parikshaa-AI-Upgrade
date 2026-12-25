import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
pairs = [(a, b) for a in range(1, n + 1) for b in range(a + 1, n + 1)]
rng.shuffle(pairs)
if kind in ("dense", "full", "even", "huge", "odd"):
    lanes = pairs
elif kind == "empty":
    lanes = []
elif kind == "tree":
    lanes = [(rng.randint(1, v - 1), v) for v in range(2, n + 1)]
elif kind == "ring":
    lanes = [(v, v % n + 1) for v in range(1, n + 1)] if n >= 3 else []
elif kind == "star":
    lanes = [(n, v) for v in range(1, n)]
elif kind == "two":
    lanes = [(a, b) for a, b in pairs if (a % 2) != (b % 2)]
else:
    lanes = pairs[:rng.randint(0, len(pairs))]
lanes = [(a, b) if rng.random() < 0.5 else (b, a) for a, b in lanes]
rng.shuffle(lanes)
deg = [0] * (n + 1)
for a, b in lanes:
    deg[a] += 1
    deg[b] += 1
print(n, len(lanes))
for a, b in lanes:
    print(a, b)
for v in range(1, n + 1):
    d = deg[v]
    if kind == "huge":
        row = arr(d + 1, 9 * 10**8, 10**9)
    elif kind == "even":
        row = [(2 * k - d) ** 2 * rng.randint(1, 3) + rng.randint(0, 2) for k in range(d + 1)]
    elif kind == "odd":
        row = [rng.randint(0, 3) if k % 2 == v % 2 else rng.randint(20, 40) for k in range(d + 1)]
    elif kind == "full":
        row = arr(d + 1, 50, 100)
        row[n - v if n - v <= d else d] = rng.randint(0, 3)
    elif kind in ("ring", "star", "tree", "two"):
        row = arr(d + 1, 0, 12)
    else:
        row = arr(d + 1, 0, 30)
    print(*row)
