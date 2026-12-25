import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, total, kind = A[1], A[2], A[3]
if kind == "maxk":
    k, total = 100, 20000
sizes = [0] * k
if kind == "onelong":
    sizes[rng.randrange(k)] = total
    for _ in range(min(k, 5)):
        sizes[rng.randrange(k)] += 1
    sizes = sizes if sum(sizes) <= 20000 else [total] + [0] * (k - 1)
elif kind == "equal":
    sizes = [total // k] * k
else:
    for _ in range(total):
        sizes[rng.randrange(k)] += 1
top = 3 if kind == "zeros" else 10**9
s = sum(sizes)
skip = rng.randint(0, s)
take = rng.randint(0, s)
if kind == "all" or kind == "maxk":
    skip, take = 0, 20000
if kind == "past":
    skip = min(20000, s + rng.randint(0, 2))
if kind == "tail":
    skip, take = max(0, s - 2), 20000
print(k, skip, take)
for m in sizes:
    print(m, *[rng.randint(0, top) for _ in range(m)])
