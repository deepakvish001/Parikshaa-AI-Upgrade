import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, q, kind = A[1], A[2], A[3], A[4]
big = 100000 if q > 100 else 9
if kind in ("all", "max"):
    big = min(big, 40000)
amounts = [rng.randint(1, big) for _ in range(q)]
total = sum(amounts)
if kind == "all":
    tank = total + rng.randint(0, 5)
elif kind == "exact":
    k = rng.randint(0, q)
    tank = sum(amounts[:k])
elif kind == "zero":
    tank = 0
elif kind == "jam":
    for k in range(rng.randint(0, q // 2), q, 3):
        amounts[k] = big
    tank = sum(amounts[:q // 2])
elif kind == "max":
    amounts = [25000 if A[0] % 2 else 100000] * q
    tank = 1000000000
else:
    tank = rng.randint(0, total)
tank = min(tank, 1000000000)
print(r, c, tank, q)
for k in range(q):
    if kind == "max" or kind == "onecell":
        print(r - 1, c - 1, amounts[k])
    else:
        print(rng.randrange(r), rng.randrange(c), amounts[k])
