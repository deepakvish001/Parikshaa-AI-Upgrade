import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, base, cap, limit, kind = A[0], A[1], A[2], A[3], A[4], A[5]
print(n + 2)
print(base, cap, limit)
print(*[rng.choice([0, 100, rng.randint(0, 100), rng.randint(0, 100)]) for _ in range(rng.randint(1, 9))])
for i in range(n):
    if kind == "down":
        words = ["busy", "lost"] * 4 + ["ok"]
    elif kind == "mix":
        words = ["busy", "busy", "lost", "ok", "wrong", "barred"]
    else:
        words = ["busy", "lost", "wrong", "barred"]
    plan = [f"{rng.choice(words)}:{rng.choice([0, 1, 7, 20, 300])}" for _ in range(rng.randint(1, limit + 1))]
    print(f"can{i + 1}", *plan)
