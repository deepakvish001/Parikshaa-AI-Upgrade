import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m = A[1], A[2]
seen = set()
while len(seen) < m:
    if len(A) > 3:
        u, v = 1, rng.randint(2, n)
    else:
        u, v = rng.sample(range(1, n + 1), 2)
    if (u, v) not in seen and (v, u) not in seen:
        seen.add((u, v))
pairs = sorted(seen)
rng.shuffle(pairs)
print(n, m)
for u, v in pairs:
    if rng.random() < 0.5:
        u, v = v, u
    print(u, v)
