import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, hi, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    x, y = rng.randint(1, hi), rng.randint(1, hi)
    p = rng.randint(1, 4)
    if kind == "exact":
        x, y = 6 * rng.randint(1, max(1, hi // 6)), 6 * rng.randint(1, max(1, hi // 6))
    elif kind == "same":
        y = x
    elif kind == "full":
        x, y = hi, hi - rng.randint(0, 40)
        p = rng.randint(1, 20)
    elif kind == "gap":
        x, y = hi, rng.randint(1, 3)
        if rng.randint(0, 1):
            x, y = y, x
    print(x, y, p)
    print(*[rng.randint(0, 6) for _ in range(x)])
    print(*[rng.randint(0, 6) for _ in range(y)])
