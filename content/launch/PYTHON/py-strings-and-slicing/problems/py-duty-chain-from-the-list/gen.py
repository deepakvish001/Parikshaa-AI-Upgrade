import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def name(lo, hi):
    return "".join(rng.choice("abcdmnr") for _ in range(rng.randint(lo, hi)))
if kind == "one":
    s = " " * rng.randint(0, 3) + name(1, min(n, 8))
elif kind == "tight":
    s = name(1, 3)
    while len(s) + 5 <= n:
        s += " " + name(1, 3)
else:
    wide = 1 if kind == "narrow" else 4
    s = " " * rng.randint(0, wide) + name(1, 3)
    while True:
        piece = " " * rng.randint(1, wide) + name(1, 3)
        if len(s) + len(piece) > n:
            break
        s += piece
print(s)
