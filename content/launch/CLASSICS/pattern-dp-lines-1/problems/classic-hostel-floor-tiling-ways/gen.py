import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "small":
    print(rng.randint(1, 12))
elif kind == "mid":
    print(rng.randint(15, 80))
elif kind == "large":
    print(rng.randint(300000, 1000000))
else:
    print(int(kind))
