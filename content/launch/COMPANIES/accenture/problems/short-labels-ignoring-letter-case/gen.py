import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "mix":
    s = "".join(rng.choice("aAbB") for _ in range(n))
elif kind == "one":
    s = "".join(rng.choice("qQ") for _ in range(n))
elif kind == "same":
    s = "k" * n
elif kind == "alt":
    s = ("xy" * n)[:n]
elif kind == "runs":
    s = ""
    while len(s) < n:
        c = rng.choice("abcde")
        size = rng.choice([1, 2, 2, 3, 8, 9, 10, 11, 18, 19, 20])
        s += "".join(rng.choice([c, c.upper()]) for _ in range(size))
    s = s[:n]
else:
    s = "".join(rng.choice("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ") for _ in range(n))
print(s)
