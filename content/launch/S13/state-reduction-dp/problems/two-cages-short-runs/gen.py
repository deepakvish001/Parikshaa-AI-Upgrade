import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, limit, top, kind = A[1], A[2], A[3], A[4]
limit = min(limit, n)
p, q = rng.randint(1, top), rng.randint(1, top)
jobs = []
if kind == "ends":
    # the jobs live at the two ends of the shaft
    for i in range(n):
        side = rng.random() < 0.5
        a, b = (rng.randint(1, max(1, top // 20)) for _ in range(2))
        jobs.append((top + 1 - a, top + 1 - b) if side else (a, b))
elif kind == "runs":
    # long runs of jobs at one place, then at another
    while len(jobs) < n:
        mid = rng.randint(1, top)
        for _ in range(rng.randint(1, 2 * limit + 1)):
            jobs.append(tuple(min(top, max(1, mid + rng.randint(-2, 2))) for _ in range(2)))
    jobs = jobs[:n]
elif kind == "swing":
    # full trips over the whole shaft
    p, q = 1, 1
    jobs = [(1, top) for i in range(n)]
elif kind == "still":
    jobs = [(top // 2 + 1, top // 2 + 1)] * n
elif kind == "few":
    # only three levels, so many run starts share a level
    levels = [rng.randint(1, top) for _ in range(3)]
    jobs = [(rng.choice(levels), rng.choice(levels)) for _ in range(n)]
elif kind == "climb":
    # each job a little higher than the one before
    jobs = [(1 + i * (top - 1) // n, 1 + (i + 1) * (top - 1) // n) for i in range(n)]
elif kind == "base":
    # one resting level is used again and again
    home = rng.randint(1, top)
    for i in range(n):
        a = rng.randint(1, top)
        jobs.append((a, home if rng.random() < 0.6 else rng.randint(1, top)))
else:
    jobs = [(rng.randint(1, top), rng.randint(1, top)) for _ in range(n)]
print(n, limit, p, q)
for a, b in jobs:
    print(a, b)
