import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
jobs = []
if kind in ("small", "tight", "loose", "same"):
    total, low = 0, 0
    for _ in range(n):
        t = rng.randint(1, 5)
        r = rng.randint(0, min(t, 4))
        jobs.append([t, 0, r, rng.randint(1, 6) if kind != "same" else 3])
    dl = sorted(rng.randint(1, 4 * n + 2) for _ in range(n))
    for j, d in zip(jobs, dl):
        total += j[0]
        low += j[0] - j[2]
        if kind == "tight":
            j[1] = max(1, low + rng.randint(-1, 2))
        elif kind == "loose":
            j[1] = max(1, total - rng.randint(0, 2))
        else:
            j[1] = d
    rng.shuffle(jobs)
elif kind == "rand":
    low = 0
    for _ in range(n):
        t = rng.randint(1, 10000)
        jobs.append([t, 0, rng.randint(0, t), rng.randint(1, 10000)])
    for j in jobs:
        low += j[0] - j[2]
        j[1] = max(1, low + rng.randint(0, 20000))
    rng.shuffle(jobs)
elif kind == "huge":
    # everything must be cut to the bone, at the highest price
    jobs = [[10000, max(1, i + 1), 9999, 10000] for i in range(n)]
    rng.shuffle(jobs)
elif kind == "late":
    # cheap orders early, one deadline at the end that forces a huge purchase
    jobs = [[10000, 10000 * n, 10000, rng.randint(1, 100)] for _ in range(n - 1)]
    jobs.append([1, 10000, 0, 10000])
    rng.shuffle(jobs)
elif kind == "impossible":
    jobs = [[10, 10 * (i + 1), 1, 5] for i in range(n - 1)]
    jobs.append([10000, 10, 1, 1])
    rng.shuffle(jobs)
else:  # many orders with the same deadline
    jobs = [[10000, 5000 * n, 7000, rng.randint(1, 10000)] for _ in range(n)]
print(len(jobs))
for j in jobs:
    print(*j)
