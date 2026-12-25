import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
rows = []
now = 0


def add(u, g):
    rows.append((now, u, g))


def visit():
    rows.append((now, 0, 0))


if kind in ("small", "allgrow", "allcalm"):
    for i in range(q):
        now += rng.randint(0, 2)
        if rng.random() < 0.6:
            add(rng.randint(1, 5), 1 if kind == "allgrow" else 0 if kind == "allcalm" else rng.randint(0, 1))
        else:
            visit()
elif kind == "ties":
    for i in range(q):
        now += rng.randint(0, 1)
        if rng.random() < 0.6:
            g = rng.randint(0, 1)
            add(max(1, 20 - now % 20) if g else 20, g)
        else:
            visit()
elif kind == "random":
    for i in range(q):
        now += rng.randint(0, 40)
        if rng.random() < 0.55:
            add(rng.randint(1, 10**6), rng.randint(0, 1))
        else:
            visit()
elif kind == "pile":
    now = 0
    for i in range(q // 2):
        add(rng.randint(1, 10**6), rng.randint(0, 1))
    for i in range(q - q // 2):
        now += rng.randint(0, 50)
        visit()
elif kind == "late":
    now = 999_000_000
    for i in range(q // 2):
        now += rng.randint(0, 3)
        add(rng.randint(1, 1000), 1)
        visit() if i % 7 == 0 else None
    while len(rows) < q:
        visit()
elif kind == "catchup":
    for i in range(q * 2 // 3):
        now += rng.randint(0, 1)
        if i % 2:
            add(rng.randint(1, 50), 1)
        else:
            add(rng.randint(1, q), 0)
    while len(rows) < q:
        now += rng.randint(0, 2)
        visit()
rows = rows[:q]
if not any(r[1] == 0 for r in rows):
    rows[-1] = (rows[-1][0], 0, 0)
print(len(rows))
for r in rows:
    print(*r)
