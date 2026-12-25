import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, size, kind = A[1], A[2], A[3]
plates = []
for i in range(n):
    d = rng.randrange(size)
    if kind == "random":
        e = rng.randint(1, max(1, min(10**9, 2 * size)))
    elif kind == "short":
        e = rng.randint(1, max(1, size // n))
    elif kind == "long":
        e = rng.randint(max(1, 10**9 - size), 10**9)
    elif kind == "justmiss":
        e = min(10**9, rng.randint(1, 3) * max(1, size // n) + rng.randint(0, 1))
    elif kind == "same":
        d = size // 2
        e = rng.randint(1, min(10**9, size + 1))
    elif kind == "spaced":
        d = i * size // n
        e = max(1, min(10**9, size // n + rng.randint(-1, 1)))
    else:
        e = min(10**9, max(1, size - rng.randint(0, 2)))
    plates.append((d, e))
rng.shuffle(plates)
print(n, size)
for d, e in plates:
    print(d, e)
