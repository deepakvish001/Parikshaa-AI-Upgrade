import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, top, kind = A[1], A[2], A[3], A[4]
if kind == "equal":
    p = [top] * n
elif kind == "spikes":
    p = [top if i % 3 == 1 else rng.randint(1, max(1, top // 2 + 1)) for i in range(n)]
elif kind == "up":
    p = sorted(rng.randint(1, top) for _ in range(n))
elif kind == "down":
    p = sorted((rng.randint(1, top) for _ in range(n)), reverse=True)
elif kind == "near":
    p = [rng.randint(max(1, top - 3), top) for _ in range(n)]
elif kind == "bursts":
    p = [top if (i // 5) % 2 else 1 for i in range(n)]
else:
    p = [rng.randint(1, top) for _ in range(n)]
print(n, k)
print(*p)
