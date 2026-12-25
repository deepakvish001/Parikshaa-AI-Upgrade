import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
start = rng.randint(0, 4000)
perf = [rng.randint(0, 4000) for _ in range(n)]
if kind == "small":
    start = rng.randint(0, 12)
    perf = [rng.randint(0, 12) for _ in range(n)]
elif kind == "flat":
    v = rng.randint(0, 4000)
    perf = [v] * n
elif kind == "near":
    v = rng.randint(3, 3990)
    start = v
    perf = [v + rng.randint(-3, 7) for _ in range(n)]
elif kind == "sticky":
    r = start
    perf = []
    for i in range(n):
        p = min(4000, max(0, r + rng.choice([-1, 2, 3, 3])))
        perf.append(p)
        r = (3 * r + p) // 4
elif kind == "extremes":
    perf = [rng.choice([0, 4000]) for _ in range(n)]
elif kind == "lastbig":
    perf = [rng.randint(1000, 1004) for _ in range(n - 1)] + [4000]
print(n, start)
print(*perf)
