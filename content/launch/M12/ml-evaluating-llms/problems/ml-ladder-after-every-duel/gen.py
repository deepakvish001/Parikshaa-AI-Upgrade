import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a = n if kind == "full" else rng.randint(2, n)
    d = m if kind in ("full", "long") else rng.randint(0, m)
    start = rng.choice([0, 1000, 1200, 1500, rng.randint(0, 3000)])
    step = rng.choice([200, 160]) if kind == "wild" else rng.choice([1, 10, 24, 32, 64, 200])
    seat = rng.choice([0, 0, 15, 40, 200])
    skill = [rng.gauss(0, 1) for _ in range(a)]
    out.append("%d %d %d %d %d" % (a, d, start, step, seat))
    tie = {"ties": 0.8, "none": 0}.get(kind, 0.2)
    for _ in range(d):
        x = rng.randrange(a)
        y = (x + rng.randint(1, a - 1)) % a
        if rng.random() < tie:
            r = 0
        elif kind == "wild":
            r = 1 if x < y else 2
        else:
            r = 1 if rng.random() < 1 / (1 + 2.718 ** (skill[y] - skill[x])) else 2
        out.append("%d %d %d" % (x, y, r))
print("\n".join(out))
