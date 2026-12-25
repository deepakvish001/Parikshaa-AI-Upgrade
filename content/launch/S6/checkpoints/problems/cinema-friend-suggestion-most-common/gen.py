import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == 0:
    n = rng.randint(3, 9)
    m = rng.randint(0, min(14, n * (n - 1) // 2))
else:
    n = 100000
    m = 50000
seen = set()
s = rng.randint(1, n)
if mode == 2:
    s = 1
    for i in range(2, 252):
        seen.add((1, i))
while len(seen) < m:
    a, b = rng.randint(1, n), rng.randint(1, n)
    if mode == 2:
        a, b = rng.randint(2, 251), rng.randint(252, 700)
    if a != b:
        seen.add((min(a, b), max(a, b)))
print(n, len(seen), s)
for a, b in sorted(seen):
    print(a, b)
