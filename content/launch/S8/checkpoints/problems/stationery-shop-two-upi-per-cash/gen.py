import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, mode = A[1], A[2]
if mode == "mix":
    print("".join(rng.choice("CUU") for _ in range(n)))
elif mode == "even":
    print("".join(rng.choice("CU") for _ in range(n)))
else:
    print(mode * n)
