import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
if kind in ("big", "thin"):
    W, H = 10**8, 5 * 10**7
else:
    W, H = max(n, m, 4) + rng.randint(0, 2), rng.randint(2, 4)
    if kind == "wide":
        W, H = 2 * max(n, m), 1000


def shape(count, xl, xr, lo, hi):
    top = max(2, count // 2)
    low = max(2, count - top)
    out = []
    for size, sign in ((top, 1), (low, -1)):
        xs = sorted([xl, xr] + rng.sample(range(xl + 1, xr), size - 2))
        chain = [(x, sign * rng.randint(lo, hi)) for x in xs]
        out.append(chain)
    poly = out[0] + out[1][::-1]
    k = rng.randrange(len(poly))
    poly = poly[k:] + poly[:k]
    if rng.random() < 0.5:
        poly.reverse()
    return poly


outer = shape(n, -W, W, H, 2 * H)
if kind == "thin":
    pond = shape(m, -(m + 2), m + 2, 1, 2)
else:
    pond = shape(m, 1 - W, W - 1, 1, H - 1)
for poly in (outer, pond):
    print(len(poly))
    for p in poly:
        print(*p)
