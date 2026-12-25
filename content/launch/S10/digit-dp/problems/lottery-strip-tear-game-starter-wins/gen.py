import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "tiny":
    l = rng.randint(1, 120)
    r = l + rng.randint(0, 80)
elif kind == "three":
    l = rng.randint(100, 900)
    r = l + rng.randint(0, 99)
elif kind == "long":
    l = rng.randint(1000, 900000)
    r = l + rng.randint(0, 300)
elif kind == "one":
    l = r = rng.randint(1, 10**6)
elif kind == "start":
    l, r = 1, rng.randint(1, 2500)
elif kind == "zeros":
    base = rng.choice([100, 1000, 10000, 100000])
    l = base - rng.randint(0, 30)
    r = base + rng.randint(0, 60)
else:
    l = rng.randint(1, 10**6)
    r = rng.randint(10**17, 10**18)
    if kind == "full":
        l, r = 1, 10**18
    elif kind == "nines":
        l, r = 1, 10**18 - A[2]
    elif kind == "narrow":
        r = 10**18 - A[0]
        l = r - A[2]
    elif kind == "high":
        l = rng.randint(1, r)
print(l, r)
