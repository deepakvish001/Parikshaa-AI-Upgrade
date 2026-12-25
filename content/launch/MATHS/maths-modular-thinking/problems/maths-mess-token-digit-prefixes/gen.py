import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

length, big_k, kind = A[1], A[2], A[3]
k = rng.randint(1, big_k)
if kind == "big":
    k = big_k - rng.randint(0, 9)
if kind == "three":
    k = rng.choice([3, 9, 11])
if kind == "ten":
    k = rng.choice([2, 4, 5, 8, 10, 100, 1000])
    k = min(k, big_k)
if kind == "one":
    k = 1
if kind == "zeros":
    token = str(rng.randint(1, 9)) + "".join(rng.choice("0000000123") for _ in range(length - 1))
elif kind == "planted":
    token = ""
    while len(token) < length:
        token += str(k * rng.randint(1, 9))
    token = token[:length]
else:
    token = str(rng.randint(1, 9)) + "".join(rng.choice("0123456789") for _ in range(length - 1))
print(k)
print(token)
