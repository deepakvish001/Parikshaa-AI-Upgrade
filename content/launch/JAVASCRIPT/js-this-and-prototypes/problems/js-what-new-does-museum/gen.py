import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
only = {"tickets": [1], "members": [2], "stamps": [3], "guides": [4], "halls": [5]}.get(kind, [1, 2, 3, 4, 5])
lines = []
made = 0
for i in range(q):
    if kind == "long":
        k = 50000 if i < 4 else 0
        lines.append(["make", 5, k] + [rng.randint(0, 9) for _ in range(k)])
        continue
    r = rng.randint(1, 100)
    if kind == "tags" and made:
        r = 70 if r <= 50 else 95
    if r <= 60 or not made:
        t = rng.choice(only)
        k = 2 if t <= 2 else 1 if t <= 4 else rng.randint(0, 60 if kind == "big" else 3)
        hi = 1000 if kind == "big" else 6
        a = [rng.randint(0, hi) for _ in range(k)]
        if t == 2 and kind == "members":
            a[0] = rng.randint(0, 2)
        lines.append(["make", t, k] + a)
        made += 1
    elif r <= 80:
        lines.append(["tag", rng.randint(1, 5), rng.randint(0, 1000)])
    else:
        lines.append(["show", rng.randint(1, made)])
print(len(lines))
for t in lines:
    print(*t)
