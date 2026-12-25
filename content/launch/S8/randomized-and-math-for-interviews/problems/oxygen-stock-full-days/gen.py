import random
import sys

# Args: seed q amax dmax bmax kind
# kind: any, edge (stock at or one below a full count, a small, d = 1), flat (d = 0)
#       exact = stock at or one below a full count, with large a or d
#       zero  = stock at or just below the first day's need
#       peak  = d is 0 or 1 and the stock is near the limit (the answer is very large)
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, amax, dmax, bmax, kind = A[1], A[2], A[3], A[4], A[5]
print(q)
for _ in range(q):
    a = rng.randint(1, amax)
    d = rng.randint(0, dmax)
    b = rng.randint(0, bmax)
    if kind == "edge":
        k = rng.randint(1, 1400000000)
        a, d = rng.randint(1, 3), 1
        b = k * a + d * k * (k - 1) // 2 - rng.randint(0, 1)
    elif kind == "flat":
        a, d, b = rng.randint(1, 3), 0, bmax - rng.randint(0, 100)
    if kind == "exact":
        k = rng.randint(1000, 40000)
        a = rng.randint(amax // 2, amax)
        d = rng.randint(1, max(1, 2 * (bmax - k * a) // (k * (k - 1))))
        d = min(d, dmax)
        b = k * a + d * k * (k - 1) // 2 - rng.randint(0, 1)
    elif kind == "zero":
        a = rng.randint(2, amax)
        b = a - rng.randint(0, 1)
    elif kind == "peak":
        a, d, b = rng.randint(1, amax), rng.randint(0, 1), bmax - rng.randint(0, 100)
    print(a, d, b)
