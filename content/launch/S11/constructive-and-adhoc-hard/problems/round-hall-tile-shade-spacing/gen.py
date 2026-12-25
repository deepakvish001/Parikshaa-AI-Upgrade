import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
cases = []
if kind == "all":
    n = A[2]
    cases = [(n, a, b) for a in range(1, 10) for b in range(1, 10)]
elif kind == "mix":
    for _ in range(A[2]):
        cases.append((rng.randint(1, A[3]), rng.randint(1, 4), rng.randint(1, 4)))
elif kind == "tight":
    total = 0
    while len(cases) < A[2]:
        a, b = rng.randint(2, A[3]), rng.randint(2, A[3])
        n = a * b + rng.choice([-1, 0, 1, 1, 1, 2])
        if total + n > 10**5:
            break
        total += n
        cases.append((n, a, b))
elif kind == "one":
    n, a, b = A[2], A[3], A[4]
    cases = [(n, a, b)]
elif kind == "random":
    left = 10**5
    while left > 0 and len(cases) < 1000:
        n = min(left, rng.randint(1, A[2]))
        a = rng.randint(2, max(2, int(n**0.5)))
        b = rng.randint(2, max(2, (n - 1) // a)) if rng.random() < 0.8 else rng.randint(1, 10**5)
        cases.append((n, a, b))
        left -= n
elif kind == "huge":
    cases = [(100, 65536, 65536), (30000, 65536, 65537), (20000, 100000, 100000), (7, 100000, 1), (9, 1, 100000), (1, 100000, 100000), (30, 46341, 92682)]
print(len(cases))
for c in cases:
    print(*c)
