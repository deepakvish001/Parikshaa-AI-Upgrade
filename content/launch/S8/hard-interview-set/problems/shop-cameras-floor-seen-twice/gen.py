import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, mode = A[1], A[2]
# mode: tiny/small/big = random rectangles up to that size; nest = one inside the next;
# stack = many cameras deep over the same strip, leaving at different times;
# huge = almost the whole floor with uneven sides; cross = long thin bars across and along.
print(n)
if mode == "stack":
    top = 10**9
    for i in range(n):
        x1 = i * 1000 + rng.randint(0, 999)
        x2 = x1 + rng.randint(10**6, 2 * 10**7)
        print(x1, rng.choice([0, 10]), x2, rng.choice([top - 10, top]))
elif mode == "huge":
    for _ in range(n):
        print(rng.randint(0, 3), rng.randint(0, 3), 10**9 - 2 * rng.randint(0, 3) - 1, 10**9 - rng.randint(0, 3))
elif mode == "cross":
    for i in range(n):
        a = rng.randint(0, 10**9 - 10**5)
        thin = (a, a + rng.randint(1, 10**5))
        long = (rng.randint(0, 10**8), 10**9 - rng.randint(0, 10**8))
        x, y = (thin, long) if i % 2 else (long, thin)
        print(x[0], y[0], x[1], y[1])
elif mode == "nest":
    xs = sorted(rng.sample(range(0, 10**9), 2 * n))
    ys = sorted(rng.sample(range(0, 10**9), 2 * n))
    rows = [(xs[i], ys[i], xs[2 * n - 1 - i], ys[2 * n - 1 - i]) for i in range(n)]
    rng.shuffle(rows)
    for r in rows:
        print(*r)
else:
    top = {"tiny": 8, "small": 40, "big": 10**9}[mode]
    for _ in range(n):
        x1, x2 = sorted(rng.sample(range(top + 1), 2))
        y1, y2 = sorted(rng.sample(range(top + 1), 2))
        print(x1, y1, x2, y2)
