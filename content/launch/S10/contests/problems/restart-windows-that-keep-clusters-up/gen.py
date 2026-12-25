import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

c, kind = A[1], A[2]
if kind == "small":
    c = min(c, 3)
    k = rng.randint(1, 7)
    rows = []
    for _ in range(c):
        s = rng.randint(1, 6)
        rows.append((s, rng.randint(0, s - 1)))
    if rng.random() < 0.2:
        i = rng.randrange(c)
        rows[i] = (rows[i][0], rows[i][0])
elif kind == "tight":
    c = min(c, 3)
    k = rng.randint(3, 9)
    rows = [(rng.randint(4, 7), 0) for _ in range(c)]
    i = rng.randrange(c)
    rows[i] = (rows[i][0], rows[i][0] - 1)
elif kind == "random":
    k = rng.randint(1, 10**9)
    rows = []
    for _ in range(c):
        s = rng.randint(1, 10**9)
        rows.append((s, rng.randint(0, s - 1)))
elif kind == "slowk":
    k = 1
    rows = [(10**9, 0) for _ in range(c)]
elif kind == "over":
    k = rng.randint(1, 3)
    rows = [(10**9 - rng.randint(0, 3), 0) for _ in range(c)]
elif kind == "narrow":
    k = 10**9
    rows = [(rng.randint(1, 1000), 0) for _ in range(c)]
    rows[rng.randrange(c)] = (10**9, 10**9 - 1)
elif kind == "stuck":
    k = 10**9
    rows = [(10**9, 0) for _ in range(c)]
    rows[-1] = (5, 5)
else:
    k = 10**9
    rows = [(10**9, rng.randint(0, 3)) for _ in range(c)]
print(len(rows), k)
for s, h in rows:
    print(s, h)
