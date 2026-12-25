import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    if kind == "small":
        a, r, goal = rng.randint(1, 8), rng.randint(2, 5), rng.randint(1, 400)
    elif kind == "steady":
        a, r, goal = rng.randint(1, 9), 1, rng.randint(1, 80)
    elif kind == "exact":
        a, r = rng.randint(1, 6), rng.randint(2, 4)
        days = rng.randint(1, 7)
        goal = max(1, sum(a * r**i for i in range(days)) + rng.choice([-1, 0, 0, 1]))
    elif kind == "mix":
        a, r, goal = rng.randint(1, 20), rng.randint(1, 3), rng.randint(1, 300)
    elif kind == "big":
        a, r = rng.randint(1, 10**9), rng.choice([2, 3, rng.randint(2, 10**9)])
        goal = rng.randint(1, 10**18)
    elif kind == "power":
        a, r = rng.randint(1, 3), 2
        days = rng.randint(50, 58)
        goal = a * (2**days - 1) + rng.choice([0, 1])
    elif kind == "slow":
        a, r, goal = rng.randint(1, 3), 1, 10**18 - rng.randint(0, 100)
    else:
        a, r = rng.randint(1, 3), 2
        goal = 10**18 - rng.randint(0, 100)
    print(a, r, goal)
