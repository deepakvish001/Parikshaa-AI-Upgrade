import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**9
if kind == "rand":
    x = [rng.randint(1, 2 * n) for _ in range(n)]
    gap = rng.randint(0, 4)
elif kind == "same":
    v = rng.randint(1, big)
    x = [v] * n
    gap = rng.choice([0, 3])
elif kind == "two":
    x = [rng.choice([5, 8]) for _ in range(n)]
    gap = rng.choice([2, 3])
elif kind == "exact":
    step = rng.randint(1, 5)
    x = [1 + step * rng.randint(0, n) for _ in range(n)]
    gap = step
elif kind == "zero":
    x = [rng.randint(1, max(2, n // 3)) for _ in range(n)]
    gap = 0
elif kind == "all":
    x = [rng.randint(1, big) for _ in range(n)]
    gap = big
elif kind == "far":
    step = big // (n + 1)
    x = [1 + step * i for i in range(n)]
    rng.shuffle(x)
    gap = step - 1
elif kind == "line":
    x = list(range(1, n + 1))
    rng.shuffle(x)
    gap = 1
elif kind == "half":
    x = [rng.randint(1, big) for _ in range(n)]
    gap = big // 3
else:
    x = [rng.randint(1, big) for _ in range(n)]
    gap = rng.randint(0, big // n * 3)
print(n, gap)
print(*x)
