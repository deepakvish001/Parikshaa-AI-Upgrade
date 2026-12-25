import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind, top = A[1], min(A[2], 80000), A[3], A[4]
print(n, k)
if kind == "random":
    a = [rng.randint(-top, top) for _ in range(n)]
elif kind == "equal":
    a = [top] * n
elif kind == "negative":
    a = [rng.randint(-top, -1) for _ in range(n)]
elif kind == "positive":
    a = [rng.randint(1, top) for _ in range(n)]
elif kind == "spikes":
    a = [top if rng.random() < 0.15 else rng.randint(-1, 1) for _ in range(n)]
elif kind == "wave":
    a = [top if i % 2 else -top for i in range(n)]
elif kind == "rise":
    a = [-top + (2 * top * i) // max(1, n - 1) for i in range(n)]
else:
    a = [rng.choice([-top, top]) for _ in range(n)]
print(*a)
