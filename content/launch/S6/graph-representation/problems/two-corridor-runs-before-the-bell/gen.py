import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, top, t, shape = A[1], A[2], A[3], A[4], A[5]
seen = set()
if shape == "star":
    seen = {(1, i) for i in range(2, m + 2)}
while len(seen) < m:
    u, v = rng.sample(range(1, n + 1), 2)
    if (v, u) not in seen:
        seen.add((u, v))
pairs = sorted(seen)
rng.shuffle(pairs)
print(n, m, t)
for u, v in pairs:
    print(u, v, rng.randint(1, top))
