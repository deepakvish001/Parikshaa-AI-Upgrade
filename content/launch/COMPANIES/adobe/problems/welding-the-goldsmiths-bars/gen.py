import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "same":
    g = [rng.randint(1, 10)] * n
elif kind == "two":
    v = rng.randint(1, 9)
    g = [rng.choice([v, v + 1]) for _ in range(n)]
elif kind == "narrow":
    g = [rng.randint(1, 3) for _ in range(n)]
elif kind == "random":
    g = [rng.randint(1, 10) for _ in range(n)]
elif kind == "far":
    g = [1 + 3 * (i % 4) for i in range(n)]
elif kind == "ramp":
    g = [1 + i % 10 for i in range(n)]
elif kind == "down":
    g = [10 - i % 10 for i in range(n)]
elif kind == "split":
    g = []
    while len(g) < n:
        parts = [rng.randint(2, 6)]
        for _ in range(rng.randint(1, 6)):
            i = rng.randrange(len(parts))
            v = parts[i]
            if v > 1:
                pair = rng.choice([(v - 1, v - 1), (v - 1, v - 2), (v - 2, v - 1)])
                if min(pair) >= 1:
                    parts[i : i + 1] = pair
        g += parts
    g = g[:n]
else:
    g = [10 if i % 2 == 0 else 1 for i in range(n)]
print(n)
print(*g)
