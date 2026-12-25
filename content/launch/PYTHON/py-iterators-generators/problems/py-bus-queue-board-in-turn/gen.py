import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, b, kind = A[1], A[2], A[3]
names = ["".join(rng.choice("abc" if kind == "same" else "abcdefghijklm") for _ in range(rng.randint(1, 2 if kind == "same" else 8))) for _ in range(n)]
ks = [0] * b
left = n if kind in ("full", "one") else rng.randint(0, n)
if kind == "one":
    ks[0] = n
else:
    for _ in range(left):
        ks[rng.randrange(b)] += 1
print(n, b)
print(*names)
print(*ks)
