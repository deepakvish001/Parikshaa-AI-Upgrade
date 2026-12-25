import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
def most(n):
    return 2 * (n - 1).bit_length() + 1
print(q)
for i in range(q):
    if kind == "small":
        n = rng.randint(1, 12)
    elif kind == "tiny":
        n = rng.choice([1, 2, 3])
    elif kind == "power":
        n = 2 ** rng.randint(1, 6) + rng.choice([0, 1])
    elif kind == "mid":
        n = rng.randint(50, 1000)
    elif kind == "huge":
        n = 10**9
    elif kind == "edgex":
        n = rng.randint(2**29 + 1, 10**9)
    else:
        n = rng.randint(1, 10**9)
    x = rng.randint(1, n)
    if kind in ("edgex", "huge") and rng.random() < 0.5:
        x = rng.choice([1, 2, n - 1, n])
    w = rng.randint(1, most(n)) if rng.random() < 0.85 else 0
    if kind == "huge":
        w = i % 62
    print(n, x, w)
