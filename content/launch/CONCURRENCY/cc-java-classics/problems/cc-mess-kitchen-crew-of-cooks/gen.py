import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

w, n, kind = A[1], A[2], A[3]
pz = {"mix": 20, "clean": 0, "burnt": 90, "early": 10, "one": 15}[kind]
if kind == "one":
    w = 1
s = [0 if rng.randint(1, 100) <= pz else rng.randint(1, 100) for _ in range(n)]
if kind == "early":
    s[rng.randrange(min(w, n))] = 0
print(w, n)
print(*s)
