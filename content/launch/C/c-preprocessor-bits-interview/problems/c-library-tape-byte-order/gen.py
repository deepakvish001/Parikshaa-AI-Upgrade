import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "high":
    raw = [255] * n
elif kind == "low":
    raw = [rng.choice([0, 0, 0, 1]) for _ in range(n)]
else:
    raw = [rng.randrange(256) for _ in range(n)]
print(n, q)
print("".join("%02x" % x for x in raw))
for _ in range(q):
    if kind == "long":
        p = rng.randrange(min(8, n - 3))
        k = (n - p) // 4 - rng.randrange(min(3, (n - p) // 4))
    else:
        p = rng.randint(0, n - 4)
        k = rng.randint(1, (n - p) // 4)
    print(rng.choice("BL"), p, k)
