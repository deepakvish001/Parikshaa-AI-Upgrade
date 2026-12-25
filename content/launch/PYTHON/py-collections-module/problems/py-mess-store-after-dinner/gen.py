import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[3]
n, m = A[1], A[2]
base = ["egg", "roti", "dal", "rice", "curd", "banana", "milk", "tea"]
if kind == "many":
    base = ["".join(rng.choice("abcdefgh") for _ in range(rng.randint(1, 6))) for _ in range(400)]
if kind == "one":
    base = ["egg"]
if kind == "few":
    base = base[:3]
s = [rng.choice(base) for _ in range(n)]
a = [rng.choice(base) for _ in range(m)]
if kind == "same":
    a = s[:]
    rng.shuffle(a)
if kind == "apart":
    s = [rng.choice(base[:4]) for _ in range(n)]
    a = [rng.choice(base[4:]) for _ in range(m)]
print(" ".join(s) or "-")
print(" ".join(a) or "-")
