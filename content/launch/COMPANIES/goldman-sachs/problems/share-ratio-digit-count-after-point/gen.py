import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
d = rng.randint(0, 9)
if kind.startswith("fix"):
    p, q, d = {"fix1": (10**9, 1, 0), "fix2": (10**9, 500000, 7), "fix3": (5, 4, 0), "fix4": (1, 6, 6), "fix5": (1, 3, 3), "fix6": (1, 3, 4)}[kind]
    k = 10**18
elif kind == "small":
    q = rng.randint(1, 60)
    p = rng.randint(0, 200)
    k = rng.randint(1, 150)
    d = rng.choice([0, rng.randint(0, 9), (p % q) * 10 // q])
elif kind == "tail":
    q = rng.choice([2, 4, 5, 8, 16, 25, 40]) * rng.choice([1, 3, 7, 9])
    p = rng.randint(0, 500)
    k = rng.randint(1, 100)
    d = rng.choice([0, (p % q) * 10 // q, 3])
elif kind == "big":
    q = rng.randint(400000, 500000)
    p = rng.randint(10**8, 10**9)
    k = rng.randint(10**17, 10**18)
elif kind == "prime":
    q = rng.choice([499979, 499973, 499969, 499957])
    p = rng.randint(1, 10**9)
    k = 10**18 - rng.randint(0, 5)
else:
    q = rng.choice([3, 9, 1, 2**18, 3 * 2**17])
    p = rng.randint(1, 10**9)
    k = 10**18
    d = {3: (p % 3) * 10 // 3, 9: (p % 9) * 10 // 9}.get(q, 0)
print(p, q, d, k)
