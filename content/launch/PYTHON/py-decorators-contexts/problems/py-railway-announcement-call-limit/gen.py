import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, cap, kind = A[0], A[1], A[2], A[3]
a = rng.randint(0, cap)
b = rng.randint(0, cap)
if kind == "zero":
    a = 0
if kind == "zerolate":
    b = 0
if kind == "full":
    a = b = cap
if kind == "one":
    a = b = 1
letters = "PGL"
if kind == "pg":
    letters = "PPGGL"
if kind == "lates":
    letters = "LLLP"
print(a, b, q)
for i in range(q):
    c = rng.choice(letters)
    words = [c, str(rng.randint(1, 99999))]
    if c == "L" and rng.random() < 0.6:
        words.append(str(rng.randint(1, 999)))
    print(" ".join(words))
