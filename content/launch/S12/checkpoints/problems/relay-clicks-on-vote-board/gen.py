import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == "small":
    a = rng.randint(0, 300)
    b = a + rng.randint(0, 400)
elif mode == "zero":
    a = 0
    b = rng.randint(0, 3000)
elif mode == "edge":
    p = 10 ** rng.randint(1, 4)
    a = p - rng.randint(0, 12)
    a = max(0, a)
    b = p + rng.randint(0, 12)
elif mode == "mid":
    a = rng.randint(0, 3000)
    b = a + rng.randint(0, 5000)
elif mode == "big":
    a, b = sorted([rng.randint(0, 10**15), rng.randint(0, 10**15)])
elif mode == "full":
    a = rng.randint(0, 1000)
    b = 10**15 - rng.randint(0, 1000)
else:
    p = 10 ** rng.randint(6, 14)
    a = p - rng.randint(1, 1000)
    b = 10**15 - rng.randint(0, 10**6)
print(a, b)
