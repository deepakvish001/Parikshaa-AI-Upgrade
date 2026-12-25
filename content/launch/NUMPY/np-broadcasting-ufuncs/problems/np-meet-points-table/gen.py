import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, amax, emax, kind = A[1], A[2], A[3], A[4]
print(t)
for _ in range(t):
    if kind in ("full", "tie"):
        a, e = amax, emax
    else:
        a, e = rng.randint(1, amax), rng.randint(1, emax)
    print(a, e)
    race = [rng.randint(0, 1) for _ in range(e)]
    if kind == "tie":
        race = [0] * e
    print(*race)
    if kind == "tie":
        rows = []
        first = [100] * (e // 2) + [50] * (e - e // 2)
        for i in range(a):
            row = first[:]
            rng.shuffle(row)
            rows.append(row)
        if a > 1:
            rows[0] = [75] * e
            rows[1] = first
        for row in rows:
            print(*row)
        continue
    for i in range(a):
        if kind == "zeros":
            row = [0 if rng.random() < 0.7 else rng.randint(1, 9) for _ in range(e)]
        elif kind == "small":
            row = [rng.choice([0, 1, 2, 4]) for _ in range(e)]
        else:
            row = [0 if rng.random() < 0.05 else rng.randint(1, 1000000) for _ in range(e)]
        print(*row)
