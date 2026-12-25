import random
import sys

# Args: seed q nmax big kind
# kind: any, top (n and m near their largest)
#       one    = r is 1
#       rest1  = r leaves remainder 1 modulo m (r = m + 1 or 2m + 1)
#       powers = n is a power of two or one less, m is prime
#       shared = m is a multiple of r - 1, so r - 1 has no inverse
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, nmax, big, kind = A[1], A[2], A[3], A[4]
print(q)
for _ in range(q):
    a = rng.randint(1, big)
    r = rng.randint(1, big)
    n = rng.randint(max(1, nmax - nmax // 10), nmax) if kind == "top" else rng.randint(1, nmax)
    m = rng.randint(max(1, big - big // 10), big) if kind == "top" else rng.randint(1, big)
    if kind == "one":
        r = 1
    elif kind == "rest1":
        m = rng.randint(2, big // 3)
        r = m * rng.randint(1, 2) + 1
    elif kind == "powers":
        n = 2 ** rng.randint(1, 59) - rng.randint(0, 1)
        m = rng.choice((999999937, 998244353, 1000000000 - 63))
    elif kind == "shared":
        r = rng.randint(3, 1000)
        m = (r - 1) * rng.randint(2, big // 1000)
    print(a, r, n, m)
