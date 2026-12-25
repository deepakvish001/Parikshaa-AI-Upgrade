import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
print(n, q)
top = 40 if kind in ("small", "samex", "onepoint") else 10**9
rows = []
for i in range(n):
    x = rng.randint(0, top)
    fee = rng.randint(0, 200 if top == 40 else 10**9)
    rate = rng.randint(1, 20 if top == 40 else 10**6)
    if kind == "samex":
        x = rng.choice([5, 10, 30])
    if kind == "onepoint":
        x = 20
    if kind == "left":
        x = rng.randint(0, 10**8)
    if kind == "right":
        x = rng.randint(9 * 10**8, 10**9)
    if kind == "big":
        x = rng.choice([0, 10**9]) if i % 2 else rng.randint(0, 10**9)
        fee = rng.randint(10**9 - 1000, 10**9)
        rate = rng.randint(10**6 - 1000, 10**6)
    if kind == "envelope":
        rate = rng.randint(1, 10**6)
        x = rng.randint(0, 10**9)
        fee = max(0, 10**9 - rate * 900 - rng.randint(0, 1000))
    if kind == "cheapfar":
        x, fee, rate = rng.randint(4 * 10**8, 6 * 10**8), 10**9, 10**6
        if i < 3:
            x, fee, rate = [0, 10**9, 1][i], 0, 1
    rows.append((x, fee, rate))
for row in rows:
    print(*row)
for j in range(q):
    p = rng.randint(0, top)
    h = rng.randint(1, 30 if top == 40 else 10**9)
    if kind in ("samex", "onepoint") or rng.random() < 0.2:
        p = rng.choice(rows)[0]
    if kind == "left":
        p = rng.randint(9 * 10**8, 10**9)
    if kind == "right":
        p = rng.randint(0, 10**8)
    if kind == "big":
        p = rng.choice([0, 10**9])
        h = rng.randint(10**9 - 1000, 10**9)
    if kind in ("envelope", "cheapfar"):
        h = rng.randint(1, 2000)
    print(p, h)
