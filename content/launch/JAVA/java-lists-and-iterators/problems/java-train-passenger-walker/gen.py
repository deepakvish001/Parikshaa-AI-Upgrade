import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

c, total, q, kind = A[1], A[2], A[3], A[4]
sizes = [0] * c
if kind == "last":
    sizes[-1] = total
elif kind == "first":
    sizes[0] = total
else:
    spots = list(range(c))
    if kind == "gaps":
        spots = [i for i in range(c) if i % 4 == 0]
    for _ in range(total):
        sizes[rng.choice(spots)] += 1
print(c, q)
for m in sizes:
    print(m, *[rng.randint(1, 100) for _ in range(m)])
left = 100000
for i in range(q):
    spare = left - (q - i - 1)
    if q > 1000:
        k = rng.randint(1, 3)
    else:
        k = rng.randint(1, max(1, min(spare, total + 2)))
    k = max(1, min(k, spare))
    left -= k
    print("F" if kind == "one" else rng.choice("FT"), 1 if kind == "one" else k)
