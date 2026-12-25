import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, total, kind = A[1], A[2], A[3]
r = rng.randint(1, 5)
if kind in ("straight", "solo", "gaps0"):
    r = 0
if kind == "every":
    r = 1
if kind == "rare":
    r = rng.randint(total // 3 + 1, total // 2 + 2)
q = [0] * k
if kind == "solo":
    q[rng.randrange(k)] = total
elif kind in ("equal", "straight"):
    q = [total // k] * k
    q[0] += total - sum(q)
else:
    seats = list(range(k))
    if kind in ("gaps", "gaps0") and k > 2:
        seats = rng.sample(seats, max(2, k // 2))
    for _ in range(total):
        q[rng.choice(seats)] += 1
print(k, r)
print(*q)
