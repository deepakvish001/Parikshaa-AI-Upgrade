import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
def w(lo, hi):
    s = "".join(rng.choice("abcdefghij") for _ in range(rng.randint(lo, hi)))
    return s.capitalize()
print(t)
for _ in range(t):
    name = w(11, 15) if kind == "long" else w(10, 10) if kind == "ten" else w(1, 15)
    city = w(15, 15) if kind == "long" else w(1, 15)
    if kind == "light":
        g = rng.randint(1, 99)
    elif kind == "whole":
        g = 100 * rng.randint(1, 500)
    elif kind == "heavy":
        g = rng.randint(10000, 50000)
    else:
        g = rng.randint(1, 50000)
    print(name, city, g)
