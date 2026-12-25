import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, top, kind = A[1], A[2], A[3]
print(q)
if kind == "far":
    half = q // 2
    for i in range(half):
        print(1, i * 2 + 1)
    for _ in range(q - half):
        print(3, rng.randint(half, 2 * half + 1))
else:
    opened = []
    for i in range(q):
        r = rng.randint(1, 100)
        t = 1 if r <= 40 else 2 if r <= (65 if kind == "churn" else 50) else 3
        if kind == "asks" and i > 20:
            t = 3
        if opened and rng.randint(1, 100) <= 50:
            x = rng.choice(opened)
            if kind == "near":
                x = min(top, max(0, x + rng.randint(-1, 1)))
        else:
            x = rng.choice([0, top, rng.randint(0, top), rng.randint(0, top), rng.randint(0, top)])
        if t == 1:
            opened.append(x)
        print(t, x)
