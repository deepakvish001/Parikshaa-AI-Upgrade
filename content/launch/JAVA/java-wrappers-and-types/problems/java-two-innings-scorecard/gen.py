import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
edge = [-1000, -129, -128, -127, 0, 126, 127, 128, 129, 1000]
def one():
    if rng.randint(1, 100) <= (0 if kind == "full" else 100 if kind == "none" else 25):
        return "-"
    if kind == "small":
        return str(rng.randint(-3, 3))
    if kind in ("edge", "full"):
        return str(rng.choice(edge))
    return str(rng.randint(-1000, 1000))
print(n)
for _ in range(n):
    x = one()
    y = one()
    if kind in ("tie", "full") and rng.randint(1, 2) == 1:
        y = x
    print(x, y)
