import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, T, kind = A[1], A[2], A[3]
gap = rng.randint(0, max(1, T // 10))
if kind == "nogap":
    gap = 0
elif kind == "biggap":
    gap = rng.randint(T // 3, T)
elif kind == "huge":
    gap = 10**8
jobs = []
for i in range(n):
    length = rng.randint(1, max(1, T // max(2, n // 3)))
    if kind == "long":
        length = rng.randint(1, T)
    s = rng.randint(0, T - 1)
    e = min(T, s + length)
    p = rng.randint(1, 10**6 if T > 1000 else 20)
    w = rng.randint(0, 1)
    jobs.append([s, e, p, w])
if kind in ("chain", "alternate", "oneway"):
    step = max(1, T // (n + 1))
    jobs = []
    for i in range(n):
        s = min(i * step, T - 1)
        e = max(s + 1, min(T, s + step))
        if kind != "chain":
            e = max(s + 1, e - rng.randint(0, min(2, step - 1)))
        p = rng.randint(1, 10**6 if T > 1000 else 20)
        w = 0 if kind == "oneway" else (i % 2 if kind == "alternate" else (rng.random() < 0.1) * 1)
        jobs.append([s, e, p, w])
    gap = rng.randint(1, 3 * step)
    rng.shuffle(jobs)
print(n, gap)
for job in jobs:
    print(*job)
