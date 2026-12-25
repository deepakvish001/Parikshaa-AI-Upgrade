import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
if kind in ("any", "twins", "chain", "allpairs", "one", "multiples", "primes"):
    k = rng.randint(1, 5)
    x = rng.randint(1, 40)
    periods = [rng.randint(1, 12) for _ in range(k)]
    if kind == "twins":
        base = [rng.randint(1, 6) for _ in range(2)]
        periods = [rng.choice(base) for _ in range(rng.randint(2, 5))]
    elif kind == "chain":
        periods = [2 ** rng.randint(0, 4) for _ in range(k)]
    elif kind == "allpairs":
        half = [rng.randint(1, 9) for _ in range(rng.randint(1, 3))]
        periods = half + half
        rng.shuffle(periods)
    elif kind == "one":
        periods = [rng.randint(1, 30)]
    elif kind == "multiples":
        b = rng.randint(2, 5)
        periods = [b * rng.randint(1, 6) for _ in range(k)]
    elif kind == "primes":
        periods = rng.sample([2, 3, 5, 7, 11], k)
else:
    k = 15
    x = 10**9 - rng.randint(0, 1000)
    if kind == "huge":
        periods = [10**9 - rng.randint(0, 1000) for _ in range(k)]
    elif kind == "tiny":
        periods = rng.sample(range(2, 40), k)
    elif kind == "single":
        periods = [999999937]
    elif kind == "ones":
        periods = [1] * 15
    elif kind == "mid":
        periods = rng.sample(range(10**4, 10**6), k)
    elif kind == "lcm":
        periods = rng.sample([d for d in range(2, 721) if 720 % d == 0], k)
    elif kind == "cancel":
        half = rng.sample(range(10**8, 10**9), 7)
        periods = half + half + [10**9]
    else:
        half = rng.sample(range(2, 100), 7)
        periods = half + half
print(len(periods), x)
print(*periods)
