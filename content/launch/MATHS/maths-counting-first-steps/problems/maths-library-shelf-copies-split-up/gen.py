import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "tiny":
    k = rng.randint(1, 4)
    c = [1] * k
    for _ in range(rng.randint(0, 8 - k)):
        c[rng.randrange(k)] += 1
elif kind == "ones":
    c = [1] * rng.randint(1, 7)
elif kind == "single":
    c = [rng.randint(1, 8)]
elif kind == "twos":
    c = [2] * rng.randint(1, 4)
elif kind == "onebig":
    c = [rng.randint(3, 5)] + [1] * rng.randint(1, 3)
elif kind == "random":
    k = 60000
    c = [1] * k
    for _ in range(200000 - k):
        c[rng.randrange(k)] += 1
elif kind == "pairs":
    c = [3] * 60000
    c[0] += 20000
elif kind == "huge":
    c = [140000] + [1] * 59999
elif kind == "mid":
    c = [rng.randint(1, 4000) for _ in range(90)]
print(len(c))
print(*c)
