import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    size = n if kind == "big" else rng.randint(1, n)
    top = 1000000 if kind == "big" else n + 3
    codes = rng.sample(range(1, top + 1), min(top, size if kind == "big" else rng.randint(0, 4)))
    books = codes + rng.sample(range(1, top + 1), 1)
    print(size, len(codes))
    hi = 1000 if kind == "big" else 4
    rate = 100 if kind == "big" else 3
    for loan in rng.sample(range(1, 100000), size):
        paid = 0 if kind == "unpaid" else rng.randint(0, 500 if kind == "big" else 4)
        kept = rng.randint(0, hi)
        if kind == "tie":
            kept, paid = 4, 0
        print(loan, rng.choice(books), kept, paid)
    for c in codes:
        free, r = rng.randint(0, hi), rng.randint(1, rate)
        if kind == "tie":
            free, r = 2, 2
        print(c, free, r)
