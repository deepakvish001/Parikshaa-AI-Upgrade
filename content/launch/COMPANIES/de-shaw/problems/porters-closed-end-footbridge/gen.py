import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, L, q, kind = A[1], A[2], A[3], A[4]
n = min(n, L - 1)
if kind == "low":
    pos = list(range(1, n + 1))
    rng.shuffle(pos)
elif kind == "high":
    pos = list(range(L - n, L))
    rng.shuffle(pos)
else:
    pos = rng.sample(range(1, L), n)
if kind == "west" or kind == "high":
    d = "W" * n
elif kind == "east":
    d = "E" * n
elif kind == "split":
    mid = sorted(pos)[n // 2]
    d = "".join("E" if p < mid else "W" for p in pos)
else:
    d = "".join(rng.choice("EW") for _ in range(n))
print(n, L, q)
print(*pos)
print(d)
print(*[rng.randint(1, n) for _ in range(q)])
