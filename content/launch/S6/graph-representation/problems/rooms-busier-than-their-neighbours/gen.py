import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, shape = A[1], A[2], A[3]
seen = set()
if shape == "star":
    seen = {(1, i) for i in range(2, m + 2)}
while len(seen) < m:
    u, v = rng.sample(range(1, n + 1), 2)
    if shape == "hub" and rng.random() < 0.5:
        u = 1
        v = rng.randint(2, n)
    if (v, u) not in seen:
        seen.add((u, v))
pairs = sorted(seen)
rng.shuffle(pairs)
print(n, m)
for u, v in pairs:
    print(u, v)
