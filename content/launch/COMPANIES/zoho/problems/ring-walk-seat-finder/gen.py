import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, q = A[1], A[2]
if kind == "tiny":
    R, C = rng.randint(1, 5), rng.randint(1, 5)
elif kind == "small":
    R, C = rng.randint(1, 12), rng.randint(1, 12)
elif kind == "wide":
    R, C = rng.randint(1, 4), rng.randint(5, 30)
elif kind == "tall":
    R, C = rng.randint(5, 30), rng.randint(1, 4)
elif kind == "huge":
    R, C = 10**9, 10**9
elif kind == "near":
    R, C = rng.randint(10**8, 10**9), rng.randint(10**8, 10**9)
elif kind == "thin":
    R, C = 1, 10**9
elif kind == "slim":
    R, C = 10**9, 3
else:
    R, C = 10**9 - 1, 10**9 - 1
total = R * C
ks = []
for i in range(q):
    if kind in ("huge", "odd") and i % 3 == 0:
        ks.append(total - rng.randint(0, 40))
    elif i % 3 == 1:
        m = rng.randint(0, (min(R, C) - 1) // 2)
        before = total - (R - 2 * m) * (C - 2 * m)
        ks.append(min(total, max(1, before + rng.randint(-1, 2))))
    else:
        ks.append(rng.randint(1, total))
print(R, C, q)
for k in ks:
    print(k)
