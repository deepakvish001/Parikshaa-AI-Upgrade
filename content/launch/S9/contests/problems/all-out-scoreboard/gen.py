import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "random":
    s = "".join(rng.choice("WL") for _ in range(n))
elif kind == "home-strong":
    s = "".join(rng.choice("WWWWL") for _ in range(n))
elif kind == "away-strong":
    s = "".join(rng.choice("LLLLW") for _ in range(n))
elif kind == "runs":
    s = ""
    while len(s) < n:
        s += rng.choice("WL") * rng.randint(1, 16)
    s = s[:n]
elif kind == "alternate":
    s = ("WL" * n)[:n]
elif kind == "swing":
    s = ""
    while len(s) < n:
        s += "L" * rng.randint(3, 6) + "W" * rng.randint(7, 9)
    s = s[:n]
else:
    s = kind * n
print(s)
