import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "small":
    lo = rng.randint(1, 300)
    hi = lo + rng.randint(0, 1500)
    k = rng.randint(1, 12)
elif mode == "mid":
    lo = rng.randint(1, 10**5)
    hi = lo + rng.randint(1000, 30000)
    k = rng.randint(1, 45)
elif mode == "wide":
    lo = rng.randint(1, 10**6)
    hi = rng.randint(10**17, 10**18)
    k = rng.randint(1, 100)
else:
    lo, hi, k = rng.randint(1, 50), 10**18 - rng.randint(0, 1000), rng.choice([1, 2, 3, 5])
print(lo, hi, k)
