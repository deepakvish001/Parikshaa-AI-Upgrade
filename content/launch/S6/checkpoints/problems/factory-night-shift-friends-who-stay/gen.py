import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

mode = A[1]
if mode == 0:
    n = rng.randint(1, 9)
    k = rng.randint(1, min(3, n))
    seen = set()
    for _ in range(rng.randint(0, 16)):
        a, b = rng.randint(1, n), rng.randint(1, n)
        if a != b:
            seen.add((min(a, b), max(a, b)))
elif mode == 1:
    n = 50000
    k = rng.randint(2, 3)
    seen = set()
    while len(seen) < 50000:
        a = rng.randint(1, n)
        b = rng.randint(1, n)
        if a != b:
            seen.add((min(a, b), max(a, b)))
else:
    n = 50000
    k = 2
    seen = {(i, i + 1) for i in range(1, n)}
print(n, len(seen), k)
for a, b in sorted(seen):
    print(a, b)
