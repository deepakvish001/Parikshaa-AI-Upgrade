import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import random
t, maxn, kind = A[1], A[2], A[3]
cases = []
left = 100000
for _ in range(t):
    if kind == "full":
        n = maxn
    else:
        n = rng.randint(1, maxn)
    n = min(n, left)
    if n < 1:
        break
    left -= n
    low, top = n + n % 2, n * n // 2
    if kind == "min":
        k = low + 2 * rng.randint(-1, 1)
    elif kind == "max":
        k = top // 2 * 2 - 2 * rng.randint(-1, 1)
    elif kind == "gap":
        k = 2 * rng.randint(max(0, n - 2), 3 * n // 2 + 2)
    elif kind == "odd":
        k = rng.randint(0, top + 3) | 1
    elif kind == "top":
        k = top // 2 * 2 - 2 * rng.randint(0, 3)
    elif kind == "over":
        k = rng.choice([10**10, top + 1, top + 2, 0])
    else:
        k = 2 * rng.randint(low // 2, max(low // 2, top // 2))
    cases.append((n, max(0, k)))
print(len(cases))
for n, k in cases:
    print(n, k)
