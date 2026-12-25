import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
lo, hi = -2147483648, 2147483647
if kind == "small":
    ids = rng.sample(range(-8, 3 * n), n)
elif kind == "edges":
    pool = list({lo, lo + 1, lo + 2, hi, hi - 1, hi - 2, 0, 1, -1, 2000000000, -2000000000, 5, -5})
    ids = rng.sample(pool, min(n, len(pool)))
    ids += rng.sample(range(100, 10100), n - len(ids))
else:
    ids = rng.sample(range(lo, hi), n)
print(n, q)
for i in ids:
    print(i, rng.randint(0, 10000))
for _ in range(q):
    r = rng.randint(0, 9)
    if r < 7:
        print(rng.choice(ids))
    elif r < 9:
        print(max(lo, min(hi, rng.choice(ids) + rng.choice([-1, 1]))))
    else:
        print(rng.choice([lo, hi, 0]))
