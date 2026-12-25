import random
import sys

# Args: seed n h g kind. kind: full (every hour), rand (random windows),
# exact (two hour windows exactly g apart), edges (windows that touch hour 1 or hour h).
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, h, g = A[1], A[2], A[3]
print(n, h, g)
for i in range(n):
    if A[4] == "exact":
        x = 1 + g * (i % 2)
        print(x, x + 1)
    elif A[4] == "edges":
        k = rng.randint(1, max(1, h // 3))
        if rng.random() < 0.5:
            print(1, k)
        else:
            print(h - k + 1, h)
    elif A[4] == "full":
        print(1, h)
    else:
        x, y = rng.randint(1, h), rng.randint(1, h)
        print(min(x, y), max(x, y))
