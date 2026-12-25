import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "rand":
    atm = [(rng.randint(1, 9), rng.randint(1, 9)) for _ in range(n)]
elif kind == "same_ratio":
    atm = []
    for _ in range(n):
        x = rng.randint(1, 9)
        atm.append((x, 2 * x))
elif kind == "identical":
    atm = [(rng.randint(2, 6), rng.randint(2, 6))] * n
elif kind == "trap":
    # quick small ATMs and large slow ones
    atm = [(rng.randint(1, 4), rng.randint(1, 3)) if rng.random() < 0.5 else (rng.randint(20, 40), rng.randint(30, 60)) for _ in range(n)]
elif kind == "slow":
    atm = [(rng.randint(1, 100), rng.randint(900, 1000)) for _ in range(n)]
elif kind == "max":
    atm = [(100, 1000) for _ in range(n)]
elif kind == "heavy":
    atm = [(rng.randint(90, 100), rng.randint(1, 1000)) for _ in range(n)]
else:
    atm = [(rng.randint(1, 100), rng.randint(1, 1000)) for _ in range(n)]
total = sum(a for a, t in atm)
if kind == "max":
    goal = total
else:
    goal = rng.choice([1, total, rng.randint(1, total), rng.randint(max(1, total // 3), max(1, 2 * total // 3)), rng.randint(max(1, total // 3), max(1, 2 * total // 3))])
    if kind == "trap":
        goal = rng.randint(max(1, total // 5), max(1, total // 2))
print(n, goal)
for a, t in atm:
    print(a, t)
