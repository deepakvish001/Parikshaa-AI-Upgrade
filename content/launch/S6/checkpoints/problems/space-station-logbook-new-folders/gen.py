import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, depth, names, size = A[1], A[2], A[3], A[4]
pool = ["a", "b", "c", "ab", "ba", "dock", "lab", "bio"][:names]
if size:
    pool = ["".join(rng.choice("abcdefghij") for _ in range(size)) for _ in range(names)]
print(n)
total = 0
for _ in range(n):
    parts = [rng.choice(pool) for _ in range(rng.randint(1, depth))]
    path = "/".join(parts)[:100].strip("/")
    print(path)
