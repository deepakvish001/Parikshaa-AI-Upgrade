import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "small":
    s = [(rng.randint(-10, 10), rng.randint(0, 10), rng.randint(1, 5)) for _ in range(n)]
elif kind == "wall":
    s = [(rng.randint(-10, 10), 0, rng.randint(1, 5)) for _ in range(n)]
elif kind == "heavy":
    s = [(rng.randint(-10, 10), rng.randint(0, 3), 1) for _ in range(n - 1)] + [(rng.randint(-10, 10), rng.randint(0, 3), 100)]
elif kind == "skew":
    s = [(rng.randint(-3, 0), rng.randint(0, 2), rng.randint(1, 5)) for _ in range(n - 1)] + [(10000, rng.randint(0, 10000), rng.randint(1, 5))]
elif kind == "column":
    a = rng.randint(-10, 10)
    s = [(a, rng.randint(0, 10), rng.randint(1, 5)) for _ in range(n)]
elif kind == "big":
    s = [(rng.randint(-10000, 10000), rng.randint(0, 10000), rng.randint(1, 100)) for _ in range(n)]
elif kind == "far":
    s = [(rng.choice([-10000, 10000]), 10000, 100) for _ in range(n)]
elif kind == "lopsided":
    s = [(rng.randint(-10000, -9000), rng.randint(0, 100), rng.randint(50, 100)) for _ in range(n // 3)]
    s += [(rng.randint(5000, 10000), rng.randint(5000, 10000), rng.randint(1, 100)) for _ in range(n - len(s))]
else:
    s = [(-10000 if i % 2 else 10000, 1, 100) for i in range(n)]
rng.shuffle(s)
print(n)
for t in s:
    print(*t)
