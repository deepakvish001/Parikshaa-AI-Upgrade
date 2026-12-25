import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
q = rng.randint(1, 4)
jobs = []
for _ in range(n):
    s = rng.randint(0, 6 * n)
    jobs.append((s, s + rng.randint(1, 5)))
if kind == "one":
    q = 1000
elif kind == "nested":
    jobs = [(i, 3 * n - i) for i in range(n)]
elif kind == "same":
    jobs = [(3, 9)] * n
elif kind == "touch":
    q = 10**10
    jobs = [(2 * i, 2 * i + 2) for i in range(n)]
elif kind == "apart":
    q = 1
    jobs = [(5 * i, 5 * i + 2) for i in range(n)]
elif kind == "reach":
    q = 2
    jobs, s, e = [], 0, 4
    for _ in range(n):
        jobs.append((s, e))
        s = e + (e - 0) // q
        e = s + 1
        if e > 10**10:
            s, e = 0, 1
elif kind == "chain":
    q = 1000
    jobs = [(100000 * i, 100000 * i + 100000) for i in range(n)]
elif kind == "huge":
    q = 1
    jobs = [(0, 10**10)] + [(rng.randint(0, 10**10 - 1), 10**10) for _ in range(n - 1)]
elif kind == "far":
    q = 1
    step = 10**10 // n
    jobs = [(i * step, i * step + step // 3) for i in range(n)]
elif kind == "wide":
    q = rng.randint(1, 10**6)
    jobs = []
    for _ in range(n):
        s = rng.randint(0, 10**10 - 10**6)
        jobs.append((s, s + rng.randint(1, 10**6)))
if kind == "chain":
    jobs.reverse()
elif kind != "reach":
    rng.shuffle(jobs)
else:
    jobs.sort(reverse=True)
print(n, q)
for s, e in jobs:
    print(s, e)
