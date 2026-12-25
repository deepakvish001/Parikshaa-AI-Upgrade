import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, kind = A[1], A[2], A[3]
top = 10**9
price = [[rng.randint(1, 9) for _ in range(c - 1)] for _ in range(r - 1)]
if kind == "big":
    price = [[rng.randint(top // 2, top) for _ in range(c - 1)] for _ in range(r - 1)]
elif kind == "max":
    price = [[top] * (c - 1) for _ in range(r - 1)]
elif kind == "ones":
    price = [[1] * (c - 1) for _ in range(r - 1)]
elif kind == "middle":
    # one dear point in the middle, where most turns are needed
    price = [[1] * (c - 1) for _ in range(r - 1)]
    price[(r - 1) // 2][(c - 1) // 2] = top
elif kind == "border":
    price = [[top if i in (0, r - 2) or j in (0, c - 2) else 1 for j in range(c - 1)] for i in range(r - 1)]
elif kind == "powers":
    # every point has its own size, so a mistake at one point cannot hide
    price = [[max(1, 7 ** ((i * (c - 1) + j) % 10)) for j in range(c - 1)] for i in range(r - 1)]
elif kind == "mod":
    # prices next to the modulus
    price = [[998244353 + rng.randint(-1, 1) for _ in range(c - 1)] for _ in range(r - 1)]
print(r, c)
if c > 1:
    for row in price:
        print(*row)
