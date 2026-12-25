import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

length, big_r, big_m, kind = A[1], A[2], A[3], A[4]
block = "".join(rng.choice("0123456789") for _ in range(length))
r = rng.randint(1, big_r)
m = rng.randint(1, big_m)
if kind == "zeros":
    cut = rng.randint(1, max(1, length - 1))
    block = ("0" * cut + block)[:length]
if kind == "prime":
    m = rng.choice([p for p in (2, 3, 5, 7, 11, 13, 37, 41, 999999937, 1000000007) if p <= big_m] or [2])
    r = big_r - rng.randint(0, 3)
if kind == "composite":
    m = rng.choice([x for x in (1, 4, 9, 10, 12, 27, 99, 999, 1000, 999999999, 1000000000) if x <= big_m])
if kind == "ones":
    block = rng.choice(["1", "01", "10", "9"])
if kind == "big":
    r = big_r - rng.randint(0, 9)
    m = big_m - rng.randint(0, 99)
    block = "9" * (length - 1) + rng.choice("123456789")
r = max(1, r)
print(block)
print(r, m)
