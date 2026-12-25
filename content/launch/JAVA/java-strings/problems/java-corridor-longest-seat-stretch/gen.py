import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, size, kind = A[1], A[2], A[3]
print(t)
for _ in range(t):
    n = size if kind in ("full", "one", "empty") else rng.randint(1, size)
    if kind == "empty":
        print("-" * n)
    elif kind == "one":
        print(rng.choice("aQ") * n)
    elif kind == "full":
        cut = rng.randint(1, max(1, n // 2))
        print(("A" * cut + "B" * cut + "-" * n)[:n])
    else:
        abc = {"two": "ab", "case": "aA-", "gaps": "a---", "mix": "abc-", "wide": "abcdefXYZ-"}[kind]
        s = ""
        while len(s) < n:
            s += rng.choice(abc) * rng.randint(1, 4)
        print(s[:n])
