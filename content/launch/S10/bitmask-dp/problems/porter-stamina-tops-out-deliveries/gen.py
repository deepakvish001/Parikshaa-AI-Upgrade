import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "small":
    cap = rng.randint(3, 15)
    start = rng.randint(1, cap)
    jobs = [(rng.randint(1, cap + 2), rng.randint(0, cap)) for _ in range(n)]
elif kind == "tight":
    cap = rng.randint(8, 30)
    start = cap
    jobs = [(rng.randint(cap // 2, cap), rng.randint(0, cap)) for _ in range(n)]
elif kind == "same":
    cap = 12
    start = rng.randint(4, 12)
    a, f = rng.randint(2, 6), rng.randint(0, 6)
    jobs = [(a, f)] * n
elif kind == "large":
    cap = 10**9
    start = rng.randint(cap // 2, cap)
    jobs = [(rng.randint(1, cap // 3), rng.randint(0, cap // 4)) for _ in range(n)]
elif kind == "waste":
    cap = 10**9
    start = cap
    jobs = []
    for i in range(n):
        if i % 2 == 0:
            a = rng.randint(cap // 5, cap // 2)
            jobs.append((a, rng.randint(0, a // 4)))
        else:
            a = rng.randint(1, cap // 8)
            jobs.append((a, a + rng.randint(cap // 6, cap // 2)))
elif kind == "gates":
    cap = 1000
    start = rng.randint(500, 1000)
    jobs = [(a := rng.randint(100, 1000), rng.randint(max(0, a - 300), min(1000, a + 120))) for _ in range(n)]
else:  # all can always be served, so every order is possible
    cap = 10**9
    start = cap
    jobs = [(rng.randint(1, 1000), rng.randint(1000, 10**9)) for _ in range(n)]
print(n, cap, start)
for a, f in jobs:
    print(a, f)
