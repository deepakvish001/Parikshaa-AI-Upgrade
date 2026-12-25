import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
print(q)
small = q <= 40
coaches = 0
heavy = 150 if kind == "heavy" else 0
for step in range(q):
    if kind == "heavy":
        if step < heavy:
            t = 1
        elif step < 2 * heavy:
            t = 2
        else:
            t = 3 if rng.random() < 0.97 else 5
    else:
        t = rng.choice([1, 1, 2, 2, 2, 3, 4, 5, 6])
    if t == 1 and coaches >= 200:
        t = 4
    if t == 1:
        coaches += 1
        cap = 100000 if kind in ("heavy", "big") else rng.randint(1, 4 if small else 100000)
        print(1, rng.choice("SC"), cap)
    elif t in (2, 6):
        if kind == "heavy":
            print(2, step - heavy + 1, 100000)
            continue
        i = rng.randint(1, coaches + 1)
        cap = rng.randint(1, 4 if small else 100000)
        print(t, i, 100000 if kind == "big" else cap)
    else:
        print(t)
