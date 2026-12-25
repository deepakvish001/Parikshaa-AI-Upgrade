import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "zeroone":
    cost = [rng.randint(0, 1) for _ in range(10)]
elif kind == "flat":
    cost = [rng.randint(0, 9)] * 10
elif kind == "up":
    cost = list(range(10))
elif kind == "down":
    cost = list(range(9, -1, -1))
elif kind == "zeroheavy":
    cost = [9] + [rng.randint(0, 2) for _ in range(9)]
else:
    cost = [rng.randint(0, 9) for _ in range(10)]
if kind == "big" or A[2] == "big":
    lo = rng.randint(1, 1000)
    hi = 10**18 - rng.randint(0, 1000)
    k = rng.choice([rng.randint(1, 10**18), rng.randint(1, 99), 10**18, 10**17 * 9, 999999999999999999])
else:
    base = rng.choice([1, 1, 90, 990, 99990])
    lo = base + rng.randint(0, 40)
    hi = lo + rng.randint(0, 300)
    k = rng.choice([rng.randint(1, 20), rng.randint(1, 1000), 10 ** rng.randint(0, 6), 10 ** rng.randint(1, 5) - 1])
print(*cost)
print(lo, hi, k)
