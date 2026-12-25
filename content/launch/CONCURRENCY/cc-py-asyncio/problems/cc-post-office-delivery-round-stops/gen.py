import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
times = rng.sample(range(1, 301), n)
bad = [0] * n
if n:
    if kind == "mix":
        bad = [1 if rng.randint(1, 100) <= 30 else 0 for _ in range(n)]
    elif kind == "all":
        bad = [1] * n
    elif kind in ("slowest", "fastest", "middle"):
        order = sorted(range(n), key=lambda i: times[i])
        bad[order[{"slowest": n - 1, "fastest": 0, "middle": n // 2}[kind]]] = 1
    elif kind == "two":
        for i in rng.sample(range(n), min(2, n)):
            bad[i] = 1
print(n)
for t, b in zip(times, bad):
    print(t, rng.randint(1, 1000000), b)
