import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
small = n <= 8
E = rng.choice([0, rng.randint(1, 3), rng.randint(3, 8)]) if small else rng.randint(0, 10**4)
e = rng.randint(1, 4) if small else rng.randint(1, 100)
if kind in ("scan", "max"):
    E, e = 0 if kind == "scan" else 10**4, 100
elif kind == "loose":
    E = 0
print(n, E, e)
jobs = []
total_low = 0
total = 0
for i in range(n):
    a = rng.randint(1, 4 if small else 10**4)
    b = rng.randint(max(1, a - 3) if small else 1, a)
    c = rng.randint(1, 9 if small else 10**6)
    total += a
    total_low += b
    jobs.append([a, b, 0, c])
if kind in ("fit", "tight"):
    low = run = 0
    for j in jobs:
        low += j[1]
        run += j[0]
        j[2] = low if kind == "tight" else rng.randint(low, run)
    if kind == "fit":
        rng.shuffle(jobs)
elif kind == "random":
    for j in jobs:
        j[2] = rng.randint(1, max(2, total))
elif kind == "late":
    for j in jobs:
        j[2] = rng.randint(total_low, total)
elif kind == "same":
    d = rng.randint(total_low, total)
    for j in jobs:
        j[2] = d
elif kind == "loose":
    for j in jobs:
        j[2] = 10**9
elif kind == "broken":
    low = 0
    for j in jobs:
        low += j[1]
        j[2] = low
    k = rng.randrange(n)
    jobs[k][2] = max(1, jobs[k][2] - 1) if jobs[k][2] > 1 else 1
    jobs[0][2] = max(1, jobs[0][1] - 1)
elif kind == "scan":
    run = 0
    jobs = []
    for i in range(n):
        run += 1
        jobs.append([10, 1, run * 2, i + 1])
elif kind == "max":
    run = 0
    jobs = []
    for i in range(n):
        run += 1
        jobs.append([10**4, 1, run, 10**6 - rng.randint(0, 9)])
for j in jobs:
    print(*j)
