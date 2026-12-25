import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**9
f = 0
if kind == "small":
    f = rng.randint(0, 6)
    rows = [(rng.randint(2, 5), rng.randint(0, 4)) for _ in range(n)]
elif kind == "zero":
    f = rng.choice([0, 0, 1])
    rows = [(rng.randint(2, 4), rng.choice([0, 0, 0, 2])) for _ in range(n)]
elif kind == "random":
    f = rng.randint(0, big)
    rows = [(rng.randint(10**5, big), rng.randint(0, big)) for _ in range(n)]
elif kind == "double":
    f = rng.randint(1, big)
    rows = [(2, rng.randint(0, big)) for _ in range(n)]
elif kind == "flat":
    f = big
    rows = [(big, big)] * n
elif kind == "slow":
    f = big
    rows = [(10**6, 0)] * n
elif kind == "late":
    f = 5
    rows = [(2, 0)] * 200 + [(big, big)] * (n - 200)
    rng.shuffle(rows)
else:
    f = big
    rows = [(2, big)] * 19 + [(big, 0)] * (n - 19)
print(n, f)
for x, y in rows:
    print(x, y)
