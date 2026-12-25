import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[2]
n = A[1]
print(n, end=" ")
if kind == "small":
    h = [rng.randint(1, 8) for _ in range(n)]
    limit = rng.randint(0, 3 * n)
elif kind == "equal":
    h = [rng.randint(1, 1000)] * n
    limit = rng.choice([0, 1000])
elif kind == "two":
    h = [rng.choice([3, 5]) for _ in range(n)]
    limit = rng.choice([0, 2, 4, 6])
elif kind == "exact":
    # the smallest possible total is exactly the limit
    h = [rng.randint(1, 20 if n <= 12 else 1000) for _ in range(n)]
    s = sorted(h)
    limit = min(1000, sum(s[i + 2] - s[i] for i in range(0, n, 3)) - rng.choice([0, 0, 1]))
    limit = max(0, limit)
elif kind == "dense":
    # many nearly equal heights: every split fits, the counts are huge
    h = [500 + rng.randint(0, 2) for _ in range(n)]
    limit = 1000
elif kind == "clusters":
    h = [rng.choice([1, 100, 200, 300]) + rng.randint(0, 3) for _ in range(n)]
    limit = rng.randint(100, 1000)
elif kind == "wide":
    h = [rng.randint(1, 1000) for _ in range(n)]
    limit = 1000
else:
    step = 1000 // n
    h = [1 + i * step for i in range(n)]
    rng.shuffle(h)
    limit = rng.choice([1000, 900])
print(limit)
print(*h)
