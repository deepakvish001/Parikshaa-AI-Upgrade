import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, kind = A[1], A[2], A[3], A[4]
k = n - m
if kind == "low":
    blocked = rng.sample(range(k), min(m, k))
    blocked += rng.sample(range(k, n), m - len(blocked))
elif kind == "high":
    blocked = list(range(k, n))
elif kind == "front":
    blocked = list(range(m))
elif kind == "split":
    a = m // 2
    blocked = list(range(min(a, k))) + list(range(k, k + m - min(a, k)))
elif kind == "evens":
    blocked = [2 * i for i in range(m)]
else:
    blocked = rng.sample(range(n), m)
rng.shuffle(blocked)
rs = []
low = [b for b in blocked if b < k]
top = max(low) if low else 0
for _ in range(q):
    if low and (kind in ("front", "split", "low") or rng.random() < 0.6):
        if kind in ("front", "split"):
            rs.append(top - rng.randrange(min(len(low), 20)))
        else:
            rs.append(rng.choice(low))
    else:
        rs.append(rng.randrange(k))
print(n, m, q)
if m:
    print(*blocked)
print(*rs)
