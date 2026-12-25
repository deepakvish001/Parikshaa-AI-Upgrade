import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
top = 10**18
n = {"tiny": rng.randint(1, 30), "small": rng.randint(900, 3000), "mid": rng.randint(3000, 30000), "nines": rng.choice([9, 99, 100]) * 1000 + rng.randint(0, 999),
     "deep": rng.randint(99000, 130000), "edge": rng.choice([999, 1000, 9999, 10000, 100000]), "big": rng.randint(10**17, top), "max": top, "nine18": top - 1}[A[2]]
k = rng.randint(1, 1000)
m = rng.randint(2, 12)
if kind == "short":
    k = rng.randint(1, 5)
if kind == "long":
    k = rng.randint(990, 1000)
if kind == "one":
    m = 1
if kind == "bigm":
    m = rng.randint(400, 500)
if kind == "worst":
    k, m = 1000, 500
if kind == "nine":
    m = 9
print(n, k, m)
