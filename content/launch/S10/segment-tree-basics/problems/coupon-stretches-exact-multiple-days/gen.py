import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
big = 10**9
m = rng.randint(2, 8)
if kind in ("twenty", "far", "primes"):
    m = 20 if kind != "primes" else 19
if kind == "one":
    m = 1
def day():
    if kind == "small":
        return rng.randint(0, 6)
    if kind == "zeros":
        return rng.choice((0, 0, 0, 1))
    if kind == "exact":
        return m * rng.randint(0, 5)
    if kind == "ones":
        return 1
    if kind == "far":
        return big - rng.randint(0, 30)
    if kind == "two":
        return rng.choice((1, m - 1))
    return rng.randint(0, big)
a = [day() for _ in range(n)]
print(n, q, m)
print(*a)
for t in range(q):
    if t < q - 1 and rng.random() < 0.25:
        print(1, rng.randint(1, n), day())
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
        if n > 100 and kind != "mix":
            l, r = rng.randint(1, 3), n - rng.randint(0, 2)
        print(2, l, r)
