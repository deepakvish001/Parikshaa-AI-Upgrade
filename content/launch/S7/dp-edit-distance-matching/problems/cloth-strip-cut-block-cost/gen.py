import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, hi = A[1], A[2]
letters = "abc"
n = hi if kind == "big" else rng.randint(1, hi)
m = hi if kind == "big" else rng.randint(1, hi)
print("".join(rng.choice(letters) for _ in range(n)))
print("".join(rng.choice(letters) for _ in range(m)))
if kind == "big":
    print(rng.randint(10**5, 10**6), rng.randint(10**5, 10**6), rng.randint(10**5, 10**6))
else:
    print(rng.randint(0, 12), rng.randint(0, 12), rng.randint(0, 5))
