import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
s = rng.randint(0, 200)
if kind == "random":
    jobs = [(rng.randint(1, 200), rng.randint(1, 200)) for _ in range(n)]
elif kind == "tiny":
    s = rng.randint(0, 4)
    jobs = [(rng.randint(1, 4), rng.randint(1, 4)) for _ in range(n)]
elif kind == "free":
    s = 0
    jobs = [(rng.randint(1, 30), rng.randint(1, 30)) for _ in range(n)]
elif kind == "dear":
    s = 200
    jobs = [(rng.randint(1, 60), rng.randint(1, 60)) for _ in range(n)]
elif kind == "equal":
    v = rng.randint(1, 200)
    jobs = [(v, v) for _ in range(n)]
elif kind == "zigzag":
    s = rng.randint(1, 30)
    jobs = [(rng.randint(1, 20), rng.randint(150, 200)) if i % 2 == 0 else (rng.randint(150, 200), rng.randint(1, 20)) for i in range(n)]
elif kind == "slow":
    jobs = [(rng.randint(1, 50), 200) for _ in range(n)]
elif kind == "max":
    s = 200
    jobs = [(200, 200) for _ in range(n)]
elif kind == "near":
    s = rng.randint(1, 10)
    jobs = [(rng.randint(195, 200), rng.randint(195, 200)) for _ in range(n)]
elif kind == "blocks":
    s = rng.randint(20, 80)
    jobs = [(10, 190) if i * 6 // n % 2 == 0 else (190, 10) for i in range(n)]
print(len(jobs), s)
for x, y in jobs:
    print(x, y)
