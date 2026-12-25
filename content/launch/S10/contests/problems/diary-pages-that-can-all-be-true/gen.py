import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, top, kind = A[1], A[2], A[3]
day = rng.randint(10**12, 10**15)
print(n)
pool = [2**i for i in range(0, 20) if 2**i <= top] + [3**i for i in range(1, 13) if 3**i <= top]
special = [x for x in (720720, 665280, 524288, 531441, 999983, 510510, 1000000) if x <= top] or [top]
for i in range(n):
    if kind == "small":
        m = rng.randint(1, top)
        r = rng.randrange(m)
        if rng.random() < 0.5:
            r = day % m
    else:
        if kind == "powers":
            m = rng.choice(pool)
        elif kind == "rich":
            m = rng.choice(special)
        elif kind == "same":
            m = special[0]
        elif kind == "huge":
            m = rng.randint(max(1, top - 2000), top)
        else:
            m = rng.randint(1, top)
        r = day % m
    if kind in ("noisy", "powers", "rich", "huge", "same") and rng.random() < A[4] / 100000:
        r = (r + (m // 2 if m % 2 == 0 else 1)) % m
    if kind == "far" and i == n - 1:
        m, r = 2, 1 - day % 2
    if kind == "far" and i == 0:
        m, r = 2, day % 2
    if kind == "block" and i % max(1, A[4]) == 0:
        day += 1
        r = day % m
    print(m, r)
