import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

size, k, q, kind = A[1], A[2], A[3], A[4]
names = "".join(sorted(rng.sample("abcdefghijklmnopqrstuvwxyz", size)))
if k == 0:
    k = rng.randint(1, size)
if kind == "next":
    calls = "N" * q
elif kind == "ask":
    calls = ("NH" * q)[:q]
elif kind == "end":
    calls = "".join(rng.choice("NNNH") for _ in range(q - 4)) + "HNNH"
else:
    calls = "".join(rng.choice("NH") for _ in range(q))
print(names)
print(k)
print(calls)
