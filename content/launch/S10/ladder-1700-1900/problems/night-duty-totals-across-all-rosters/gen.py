import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

D, A_, m, kind = A[1], A[2], A[3], A[4]
m = min(m, D, 200)
if kind == "front":
    days = list(range(1, m + 1))
elif kind == "back":
    days = list(range(D, D - m, -1))
else:
    days = []
    seen = set()
    while len(days) < m:
        x = rng.randint(1, D)
        if x not in seen:
            seen.add(x)
            days.append(x)
rng.shuffle(days)
print(D, A_, m)
for x in days:
    if kind == "rest":
        t = 0
    elif kind == "night":
        t = 2
    elif kind == "duty":
        t = rng.choice([1, 2])
    else:
        t = rng.choice([0, 0, 1, 2])
    print(x, t)
