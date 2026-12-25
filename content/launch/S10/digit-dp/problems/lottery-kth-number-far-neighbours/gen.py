import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
top = 10**18
if kind == "small":
    d = rng.randint(0, 8)
    ks = [rng.randint(1, 400) for _ in range(rng.randint(1, 8))]
elif kind == "tiny":
    d = rng.choice([0, 1, 7, 8])
    ks = [rng.randint(1, 30) for _ in range(rng.randint(1, 6))]
elif kind == "edge":
    d = A[2]
    ks = [9, 10, 11, 12, 13, 14, 1]
elif kind == "large":
    d = rng.randint(0, 8)
    ks = [rng.randint(1, top) for _ in range(1000)]
else:
    d = A[2]
    ks = [top - i for i in range(1000)]
print(d, len(ks))
print(*ks)
