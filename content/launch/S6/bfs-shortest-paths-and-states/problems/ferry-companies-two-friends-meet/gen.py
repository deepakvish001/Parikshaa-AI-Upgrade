import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, big, kind = A[1], A[2], A[3], A[4]
s, t = rng.randint(1, n), rng.randint(1, n)
companies = []
if kind == "huge":
    half = min(n, 29990)
    order = rng.sample(range(1, n + 1), n)
    companies.append((order[:half], order[:half]))
    s, t = order[0], order[1]
else:
    left = 60000
    for _ in range(m):
        p = rng.randint(1, min(big, n))
        q = rng.randint(1, min(big, n))
        if p + q > left:
            break
        left -= p + q
        companies.append((rng.sample(range(1, n + 1), p), rng.sample(range(1, n + 1), q)))
print(n, len(companies), s, t)
for ups, downs in companies:
    print(len(ups), len(downs))
    print(*ups)
    print(*downs)
