import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind, m = A[1], A[2], A[3]
label = [1] + rng.sample(range(2, n), n - 2) + [n]
legs = []
if kind == "ladder":
    for i in range(n - 1):
        legs += [(i, i + 1, 5, 0), (i, i + 1, 5, 0)]
    legs = legs[:100000]
else:
    top = 3 if kind == "tiny" else 10**6
    if kind != "loose":
        for i in range(n - 1):
            legs.append((i, i + 1, rng.randint(1, top), rng.randint(0, 1)))
    for _ in range(m):
        x = rng.randint(0, n - 2)
        y = min(n - 1, x + rng.randint(1, 3 if n > 100 else n))
        legs.append((x, y, rng.randint(1, top), rng.randint(0, 1)))
    legs = legs[:100000]
rng.shuffle(legs)
print(n, len(legs))
for x, y, d, h in legs:
    print(label[x], label[y], d, h)
