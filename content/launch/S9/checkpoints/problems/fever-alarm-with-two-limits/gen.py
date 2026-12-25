import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
low = rng.randint(1, 1000)
high = low + rng.randint(1, 8)
if kind == "random":
    t = [rng.randint(max(1, low - 3), high + 3) for _ in range(n)]
elif kind == "between":
    t = [rng.randint(low, high) for _ in range(n)]
elif kind == "limits":
    t = [rng.choice([low, high]) for _ in range(n)]
elif kind == "never":
    t = [rng.randint(1, high - 1) for _ in range(n)]
elif kind == "openend":
    t = [rng.randint(max(1, low - 3), high) for _ in range(n)]
    cut = rng.randint(0, n - 1)
    t[cut] = high
    for i in range(cut + 1, n):
        t[i] = rng.randint(low + 1, high + 2)
elif kind == "long":
    t = [rng.randint(low + 1, high) for _ in range(n)]
    t[0] = high
    if n > 3:
        t[n // 2] = low
        t[n // 2 + 1] = high
else:
    t = [high if i % 2 == 0 else low for i in range(n)]
print(n, high, low)
print(*t)
