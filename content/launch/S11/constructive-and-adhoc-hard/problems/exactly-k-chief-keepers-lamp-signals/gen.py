import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind, n, k = A
cases = []
if kind == "one":
    cases = [(n, k)]
elif kind == "mix":
    for _ in range(rng.randint(3, 12)):
        a = rng.randint(1, n)
        cases.append((a, rng.choice([1, 2, 3, 4, a, a - 1, rng.randint(1, a), rng.randint(1, a)])))
    cases = [(a, min(max(b, 1), a)) for a, b in cases]
elif kind == "all":
    cases = [(n, i) for i in range(1, n + 1)]
else:
    left = 250000
    while len(cases) < 50 and left >= 36:
        a = rng.randint(6, min(n, int(left ** 0.5)))
        left -= a * a
        b = {"even": a - a % 2, "odd": a - 1 + a % 2, "four": 4, "few": rng.choice([1, 3, 4, 5, 6])}.get(kind, rng.randint(1, a))
        cases.append((a, b))
print(len(cases))
for a, b in cases:
    print(a, b)
