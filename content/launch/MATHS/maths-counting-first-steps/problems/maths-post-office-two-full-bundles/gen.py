import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "tiny":
    k = rng.randint(1, 6)
    c = [rng.randint(1, 6) for _ in range(k)]
    ms = [rng.randint(1, 7) for _ in range(rng.randint(1, 8))]
elif kind == "equal":
    k = rng.randint(1, 6)
    v = rng.randint(1, 5)
    c = [v] * k
    ms = list(range(1, v + 3))
elif kind == "onehuge":
    k = rng.randint(2, 6)
    c = [rng.randint(1, 3) for _ in range(k)]
    c[rng.randrange(k)] = 50
    ms = list(range(1, 6))
elif kind == "twotop":
    c = [1, 2, 9, 9, 3][: rng.randint(3, 5)]
    rng.shuffle(c)
    ms = list(range(1, 11))
elif kind == "random":
    k = 30000
    c = [rng.randint(1, 10**9) for _ in range(k)]
    ms = [rng.randint(1, 10**9) for _ in range(30000)]
elif kind == "large":
    k = 30000
    c = [rng.randint(10**9 - 1000, 10**9) for _ in range(k)]
    ms = [rng.randint(10**9 - 2000, 10**9) for _ in range(30000)]
elif kind == "onevillage":
    k = 30000
    c = [rng.randint(1, 100) for _ in range(k)]
    c[0] = 10**9
    ms = [rng.randint(1, 120) for _ in range(30000)]
elif kind == "low":
    k = 30000
    c = [rng.randint(1, 50) for _ in range(k)]
    ms = [rng.randint(1, 52) for _ in range(30000)]
print(len(c), len(ms))
print(*c)
print(*ms)
