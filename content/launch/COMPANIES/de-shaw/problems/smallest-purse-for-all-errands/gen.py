import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
jobs = []
for i in range(n):
    if kind == "small":
        a = rng.randint(0, 9)
        c = rng.randint(-a, 8)
    elif kind == "gains":
        a = rng.randint(0, 20)
        c = rng.randint(0, 9)
    elif kind == "losses":
        a = rng.randint(0, 15)
        c = -rng.randint(0, a)
    elif kind == "tie":
        a = rng.choice([4, 7])
        c = rng.choice([-4, -1, 0, 3])
    elif kind == "large":
        a = rng.randint(0, 10**9)
        c = rng.randint(-a, 10**9 - a // 2)
    elif kind == "overflow":
        a = 10**9 - rng.randint(0, 3)
        c = -a + rng.randint(0, 2)
    elif kind == "earntrap":
        small = rng.randint(1, 5000)
        a, c = (small, small) if i % 2 else (10**8 + rng.randint(0, 9 * 10**8), 10**9)
    else:
        left = rng.randint(0, 10**5)
        spend = rng.randint(1, 10**4)
        a, c = left + spend, -spend
    jobs.append((a, c))
rng.shuffle(jobs)
print(n)
for a, c in jobs:
    print(a, c)
