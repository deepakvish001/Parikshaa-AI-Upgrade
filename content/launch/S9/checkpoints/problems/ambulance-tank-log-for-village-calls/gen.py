import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "small":
    f = rng.randint(1, 12)
    d = [rng.randint(1, 8) for _ in range(n)]
elif kind == "exact":
    f = 2 * rng.randint(2, 6)
    d = [rng.choice([f // 2, f // 4 + 1, 1, f // 2 + 1]) for _ in range(n)]
elif kind == "big":
    f = 10**9
    d = [rng.choice([rng.randint(1, 10**9), 10**9, 5 * 10**8, 5 * 10**8 + 1]) for _ in range(n)]
elif kind == "fill":
    f = 10**9
    d = [rng.randint(4 * 10**8, 5 * 10**8) for _ in range(n)]
elif kind == "tiny":
    f = 10**9
    d = [rng.randint(1, 50) for _ in range(n)]
else:
    f = rng.randint(1, 10**9)
    d = [rng.randint(1, max(1, f)) for _ in range(n)]
print(n, f)
print(*d)
