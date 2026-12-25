import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
days = []
if kind == "small":
    days = [(rng.randint(0, 8), rng.randint(1, 20), rng.randint(0, 60), rng.randint(0, 4)) for _ in range(n)]
elif kind == "lead":
    z = rng.randint(1, max(1, n - 1))
    days = [(0 if i < z else rng.randint(1, 6), rng.randint(1, 10), rng.randint(5, 80), rng.randint(0, 2)) for i in range(n)]
elif kind == "cheap":
    days = [(rng.randint(3, 9), rng.randint(15, 30), rng.randint(0, 50), rng.randint(0, 2)) for _ in range(n)]
    j = rng.randrange(n)
    days[j] = (0, 1, rng.randint(0, 30), days[j][3])
elif kind == "flat":
    days = [(rng.randint(0, 3), 5, 12, rng.choice([0, 1])) for _ in range(n)]
elif kind == "sparse":
    days = [(rng.choice([0, 0, 0, 7]), rng.randint(1, 9), rng.randint(0, 40), rng.choice([0, 1, 3])) for _ in range(n)]
elif kind == "fees":
    days = [(rng.randint(1, 6), rng.randint(1, 30), rng.randint(100, 900), rng.randint(0, 3)) for _ in range(n)]
elif kind == "random":
    days = [(rng.randint(0, 10 ** 4), rng.randint(1, 10 ** 6), rng.randint(0, 10 ** 9), rng.randint(0, 100)) for _ in range(n)]
elif kind == "waves":
    for i in range(n):
        p = 1000 + abs((i % 200) - 100) * 500 + rng.randint(0, 100)
        days.append((rng.randint(0, 100), p, rng.randint(10 ** 5, 10 ** 8), rng.randint(0, 5)))
elif kind == "onecall":
    days = [(10 ** 4, 1 if i == 0 else 10 ** 6, 10 ** 9, rng.randint(0, 1)) for i in range(n)]
elif kind == "big":
    days = [(10 ** 4 - rng.randint(0, 3), 10 ** 6 - rng.randint(0, 3), 10 ** 9 - rng.randint(0, 3), 100) for _ in range(n)]
elif kind == "rising":
    days = [(rng.randint(1, 50), 1000 + 20 * i, rng.randint(0, 10 ** 6), rng.randint(0, 2)) for i in range(n)]
else:
    days = [(10 ** 4, 10 ** 6 - 30 * i, 10 ** 9 - rng.randint(0, 100), 0) for i in range(n)]
print(n)
for day in days:
    print(*day)
