import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, kind = A[1], A[2], A[3]
p = 998244353
if kind == "any":
    t = arr(n, 0, p - 1)
elif kind == "low":
    t = arr(n, 0, 3)
elif kind == "top":
    t = arr(n, p - 3, p - 1)
elif kind == "zero":
    t = [0] * n
elif kind == "one":
    t = [1] * n
else:
    # a real record: few kinds, small lengths
    kinds = [0] + arr(min(n, 6), 0, 3)
    t = [1]
    for i in range(1, n + 1):
        t.append(sum(kinds[j] * t[i - j] for j in range(1, min(i, len(kinds) - 1) + 1)) % p)
    t = t[1:]
print(n, k)
print(*t)
