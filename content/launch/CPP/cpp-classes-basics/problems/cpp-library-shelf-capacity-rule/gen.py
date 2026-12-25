import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

w, q, kind = A[1], A[2], A[3]
print(w, q)
top = max(1, w)
for _ in range(q):
    if kind == "fill":
        r = rng.choices([1, 2, 3], [8, 1, 1])[0]
    elif kind == "empty":
        r = rng.choices([1, 2, 3], [2, 6, 1])[0]
    else:
        r = rng.choices([1, 2, 3], [5, 3, 2])[0]
    if r == 2:
        print(2)
        continue
    if r == 1:
        if kind == "fill":
            t = rng.randint(1, max(1, top // 3))
        elif kind == "zero":
            t = rng.randint(-2, 2)
        elif kind == "exact":
            t = rng.choice([w, max(1, w // 2), 1])
        else:
            t = rng.randint(-1, top + 1 if top < 10**9 else top)
        print(1, t)
    else:
        x = rng.randint(0, top + 2 if top < 10**8 else top)
        if rng.randint(1, 8) == 1:
            x = -rng.randint(1, top)
        print(3, x)
