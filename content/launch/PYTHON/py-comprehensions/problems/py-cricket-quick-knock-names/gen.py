import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
pool = ["asha", "ravi", "kiran", "dev", "meena", "sonu", "bittu"]
print(n, m)
for _ in range(n):
    runs = rng.randint(0, 40)
    balls = rng.randint(1, 40)
    if kind == "equal":
        balls = max(1, runs)
    elif kind == "atmin":
        runs = max(0, m + rng.randint(-1, 1))
        balls = rng.randint(1, 30)
    elif kind == "slow":
        balls = rng.randint(min(300, runs + 1), 300)
    elif kind == "fast":
        runs, balls = rng.randint(100, 300), rng.randint(1, 100)
    print(rng.choice(pool), runs, balls)
