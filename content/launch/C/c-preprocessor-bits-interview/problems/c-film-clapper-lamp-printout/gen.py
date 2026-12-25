import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
print(t)
for _ in range(t):
    s = rng.choice([0, 127, 128, 255, rng.randrange(256), rng.randrange(256)])
    if kind == "tiny":
        n = rng.randint(1, 6)
    elif kind == "small":
        n = rng.randint(1, 60)
    elif kind == "mid":
        n = rng.randint(100, 4000)
    elif kind == "huge":
        n = 10 ** 12 - rng.randint(0, 5000)
    else:
        n = rng.randint(1, 10 ** 12)
    print(s, n)
