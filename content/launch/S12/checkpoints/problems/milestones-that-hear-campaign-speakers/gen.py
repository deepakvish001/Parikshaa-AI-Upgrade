import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, mode = A[1], A[2]
rows = []
if mode == "small":
    length = rng.randint(0, 40)
    rows = [(rng.randint(-15, 55), rng.randint(-8, 8), rng.randint(0, 12)) for _ in range(n)]
elif mode == "nested":
    length = rng.randint(30, 60)
    mid = length // 2
    rows = [(mid + rng.randint(-3, 3), 0, rng.randint(0, 20)) for _ in range(n)]
elif mode == "touch":
    length = rng.randint(10, 40)
    rows = [(rng.randint(0, length), 3, rng.choice([3, 5])) if i % 2 else (rng.randint(-5, length + 5), 0, rng.randint(0, 3)) for i in range(n)]
elif mode == "edge":
    length = 10**9
    rows = []
    for i in range(n):
        r = rng.randint(999000000, 10**9)
        rows.append((rng.randint(-10**9, 10**9), rng.choice([-1, 1, 2]), r))
elif mode == "almost":
    length = 10**9
    rows = [(0, 1, 10**9 - i) for i in range(n)]
elif mode == "wide":
    length = 10**9
    rows = [(rng.randint(-10**9, 10**9), rng.randint(-10**9, 10**9), rng.randint(0, 10**9)) for _ in range(n)]
else:
    length = 10**9
    rows = [(rng.randint(0, 10**9), rng.randint(-100, 100), rng.randint(0, 40000)) for _ in range(n)]
print(n, length)
for row in rows:
    print(*row)
