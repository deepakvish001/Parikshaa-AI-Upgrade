import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: seed n c top shape. Shapes: rise, random, slide (falls by 1, c = n/2), flat (all equal),
# exact (prices on a grid of c, so drops of exactly c), behind (dear then cheap days, later mid prices).


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, c, top, shape = A[1], A[2], A[3], A[4]
if shape in ("slide", "flat", "exact", "behind"):
    print(n, c)
    if shape == "slide":
        print(*range(n, 0, -1))
    elif shape == "flat":
        print(*[top] * n)
    elif shape == "exact":
        print(*[c * rng.randint(1, top) + 1 for _ in range(n)])
    else:
        half = [rng.randint(top - top // 10, top) if i % 2 == 0 else rng.randint(1, 100) for i in range(n // 2)]
        print(*(half + arr(n - n // 2, top // 2, top // 2 + top // 10)))
    sys.exit()

print(n, c)
if shape == "rise":
    print(*range(1, n + 1))
else:
    print(*arr(n, 1, top))
