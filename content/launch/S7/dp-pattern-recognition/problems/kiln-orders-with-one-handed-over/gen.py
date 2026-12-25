# Args: seed, sizes..., [mode]. Modes for anti tests: longjob, late, sorting, ratio, spare
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if len(A) > 3:
    n, top, mode = A[1], A[2], A[3]
    jobs = []
    if mode == "longjob":
        # several long orders that only fit if the neighbour takes one of them
        for i in range(n - 4):
            d = rng.randint(top // 2, top)
            jobs.append((rng.randint(1, 80), d, rng.randint(1, 2000)))
        for i in range(4):
            jobs.append((top - i, top, 900000 + rng.randint(0, 1000)))
    elif mode == "late":
        # the richest orders cannot be finished by anyone
        for i in range(n):
            d = rng.randint(1, top - 1)
            if i % 4 == 0:
                jobs.append((rng.randint(d + 1, top), d, 10**6))
            else:
                jobs.append((rng.randint(1, min(d, 200)), d, rng.randint(1, 10**5)))
    elif mode == "sorting":
        # every order fits, but only in deadline order; listed latest first
        at = 0
        for i in range(n):
            t = rng.randint(1, top // n)
            at += t
            jobs.append((t, at, rng.randint(1, 10**6)))
        jobs.reverse()
    elif mode == "ratio":
        for i in range(n):
            t = rng.randint(100, 900)
            jobs.append((t, top, t * 1000 + rng.randint(0, 50)))
    else:
        # one huge tight order blocks the kiln unless it goes next door
        for i in range(n - 2):
            jobs.append((rng.randint(20, 60), rng.randint(top // 2, top), rng.randint(5000, 9000)))
        jobs.append((top // 2, top // 2, 400000))
        jobs.append((3, 3, 500000))
    print(len(jobs))
    for job in jobs:
        print(*job)
    sys.exit()

most, top = A[1], A[2]
n = rng.randint(1, most)
if A[0] >= 40:
    n = most
print(n)
for _ in range(n):
    d = rng.randint(1, top)
    t = rng.randint(1, max(1, top // 2 + 1))
    if A[0] >= 50:
        d = rng.randint(top - 100, top)
        t = rng.randint(1, 100)
    print(t, d, rng.randint(1, 10**6 if A[0] >= 40 else 30))
