import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
top = A[2]
if kind == "random":
    n = rng.randint(1, top)
    k = rng.randint(1, n)
    s = rng.randint(n, n * 6)
elif kind == "end":
    n = rng.randint(2, top)
    k = rng.choice([1, n])
    s = rng.randint(n, n * 8)
elif kind == "tight":
    n = rng.randint(1, top)
    k = rng.randint(1, n)
    s = n + rng.randint(0, 3)
elif kind == "rich":
    n = rng.randint(1, max(1, top // 4))
    k = rng.randint(1, n)
    s = rng.randint(top * 2, top * 4)
elif kind == "huge":
    n = rng.randint(top // 2, top)
    k = rng.randint(1, n)
    s = 10**9 - rng.randint(0, 1000)
elif kind == "few":
    n = rng.randint(1, 5)
    k = rng.randint(1, n)
    s = 10**9 - rng.randint(0, 1000)
else:
    n = 10**9 - rng.randint(0, 100)
    k = rng.choice([1, n, rng.randint(1, n)])
    s = 10**9
print(n, k, s)
