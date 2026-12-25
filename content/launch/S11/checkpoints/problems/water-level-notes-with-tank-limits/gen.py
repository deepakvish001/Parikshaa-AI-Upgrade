import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, top, kind = A[1], A[2], A[3], A[4]
if kind == "zero":
    h = [rng.choice([0, 0, top]) for _ in range(n)]
elif kind in ("big", "bigchain", "swing"):
    h = [10**9] * n
elif kind == "small_end":
    h = [top] * n
    h[n - 1] = top // 2
else:
    h = [rng.randint(0, top) for _ in range(n)]
level = [rng.randint(0, v) for v in h]
notes = []
if kind == "three":
    print("4 3")
    print(*[10**9] * 4)
    print("1 2 -1000000000")
    print("3 4 1000000000")
    print("2 3 1000000000")
    raise SystemExit
if kind == "whole":
    print("2 2")
    print(10**9, 10**9)
    print("1 1 0")
    print("1 2 0")
    raise SystemExit
if kind in ("chain", "bigchain", "small_end"):
    step = 0 if kind == "chain" else 1
    for i in range(1, q + 1):
        x = (i - 1) % (n - 1) + 1
        d = step if kind == "bigchain" else (rng.choice([0, 1]) if kind == "small_end" else level[x] - level[x - 1])
        notes.append((x, x + 1, d))
elif kind == "swing":
    for i in range(q):
        x, y = rng.randint(1, n), rng.randint(1, n)
        notes.append((x, y, rng.choice([10**9, -(10**9), 10**9 - 1, 0, 1 - 10**9])))
elif kind == "star":
    for i in range(q):
        y = rng.randint(2, n)
        d = level[y - 1] - level[0]
        if rng.random() < 0.3:
            d += rng.choice([-1, 1])
        notes.append((1, y, d))
else:
    for i in range(q):
        x, y = rng.randint(1, n), rng.randint(1, n)
        roll = rng.random()
        d = level[y - 1] - level[x - 1]
        if roll < 0.2:
            d += rng.choice([-1, 1])
        elif roll < 0.4:
            d = rng.randint(-top, top)
        if kind == "self" and roll > 0.7:
            y, d = x, rng.choice([0, 0, 1])
        notes.append((x, y, max(-(10**9), min(10**9, d))))
print(n, len(notes))
print(*h)
for t in notes:
    print(*t)
