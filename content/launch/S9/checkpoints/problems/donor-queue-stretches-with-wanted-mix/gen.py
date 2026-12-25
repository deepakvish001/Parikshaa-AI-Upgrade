import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def text(letters):
    return "".join(rng.choice(letters) for _ in range(n))
if kind == "one":
    x = y = z = 1
    s = text("OAB")
elif kind == "small":
    x, y, z = rng.randint(1, 3), rng.randint(1, 3), rng.randint(1, 3)
    s = text("OAB")
elif kind == "double":
    k = rng.randint(2, 4)
    x, y, z = k, k * rng.randint(1, 2), k
    s = text("OAB")
elif kind == "zeroo":
    x, y, z = 0, rng.randint(1, 3), rng.randint(1, 3)
    s = text("OAB")
elif kind == "zerotwo":
    w = [0, 0, 0]
    w[rng.randrange(3)] = rng.randint(1, 10**9)
    x, y, z = w
    s = text("OAB")
elif kind == "zeroa":
    x, y, z = rng.randint(1, 3), 0, rng.randint(1, 3)
    s = text("OAB")
elif kind == "big":
    x, y, z = 10**9, 10**9, 10**9
    s = text("OAB")
elif kind == "cycle":
    x = y = z = 10**9
    s = ("OAB" * n)[:n]
elif kind == "wrap":
    x = y = z = 65536
    s = "O" * n
elif kind == "allo":
    x, y, z = 10**9, 0, 0
    s = "O" * n
elif kind == "huge":
    x, y, z = 999999999, 999999998, 1
    s = text("OAB")
else:
    x, y, z = 1, 1, 0
    s = text("OA")
print(n, x, y, z)
print(s)
