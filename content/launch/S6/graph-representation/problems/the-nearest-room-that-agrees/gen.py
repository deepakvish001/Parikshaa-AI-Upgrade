import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, top = A[1], A[2], A[3]
seen = set()
while len(seen) < m:
    u, v = rng.sample(range(1, n + 1), 2)
    if (v, u) not in seen:
        seen.add((u, v))
pairs = sorted(seen)
rng.shuffle(pairs)
print(n, m)
for u, v in pairs:
    print(u, v, rng.randint(1, top))
