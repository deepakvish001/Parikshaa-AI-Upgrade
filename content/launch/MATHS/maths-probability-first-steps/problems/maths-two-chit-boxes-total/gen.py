import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    a, b = rng.randint(1, 8), rng.randint(1, 8)
    s = rng.randint(1, a + b + 2)
elif kind == "narrow":
    a, b = rng.randint(1, 3), rng.randint(9, 20)
    if rng.random() < 0.5:
        a, b = b, a
    s = rng.randint(min(a, b) + 1, max(a, b) + 1)
elif kind == "middle":
    a, b = rng.randint(2, 30), rng.randint(2, 30)
    s = (a + b + 2) // 2
elif kind == "edge":
    a, b = rng.randint(1, 30), rng.randint(1, 30)
    s = rng.choice([1, 2, a + b, a + b + 1])
elif kind == "large":
    a, b = rng.randint(500000, 10**6), rng.randint(500000, 10**6)
    s = rng.randint(2, a + b)
else:
    a, b = 10**6, rng.randint(999000, 10**6)
    s = a + 1 - rng.randint(0, 50)
print(a, b, s)
