import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, n, m, letters = A[1], A[2], A[3], "rsgmwpqtuv"[:A[4]]
a = "".join(rng.choice(letters) for _ in range(n))
if A[5]:
    b = []
    while len(b) < m:
        start = rng.randrange(n)
        b += list(a[start:start + rng.randint(1, 2 * k + 1)]) + [rng.choice(letters)]
    b = "".join(b[:m])
else:
    b = "".join(rng.choice(letters) for _ in range(m))
print(k)
print(a)
print(b)
