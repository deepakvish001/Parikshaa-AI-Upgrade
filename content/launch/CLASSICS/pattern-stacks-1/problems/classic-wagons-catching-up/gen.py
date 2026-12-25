import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top = max(n + 2, min(10**6, 4 * n))
if kind in ("wide", "far", "allcatch", "slowlead", "never"):
    top = 10**6
pos = sorted(rng.sample(range(1, top + 1), n))
if kind == "tiny":
    speed = [rng.randint(1, 4) for _ in range(n)]
elif kind == "equal":
    speed = [7] * n
elif kind == "never":
    speed = sorted(rng.sample(range(1, 10**6 + 1), n))
elif kind == "allcatch":
    speed = sorted(rng.sample(range(1, 10**6 + 1), n), reverse=True)
elif kind == "slowlead":
    speed = [rng.randint(10**5, 10**6) for _ in range(n - 1)] + [1]
elif kind == "saw":
    speed = [10 - i % 5 * 2 + rng.randint(0, 1) for i in range(n)]
elif kind == "far":
    pos = [1] + list(range(10**6 - 2 * n, 10**6 - 2 * n + 2 * (n - 1), 2))
    speed = [3] + [10**6 - i for i in range(n - 2)] + [2]
    speed = speed[:n]
elif kind == "line":
    pos = list(range(1, n + 1))
    speed = [n - i for i in range(n)]
else:
    speed = [rng.randint(1, 10**6 if kind == "wide" else 12) for _ in range(n)]
print(n)
for p, v in zip(pos, speed):
    print(p, v)
