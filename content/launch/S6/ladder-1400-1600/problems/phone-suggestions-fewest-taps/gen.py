import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, length, letters, top = A[1], A[2], A[3], A[4]
pool = "abcdefghijklmnopqrstuvwxyz"[:letters]
seen = {}
tries = 0
while len(seen) < n and tries < 30 * n:
    tries += 1
    w = "".join(rng.choice(pool) for _ in range(rng.randint(1, length)))
    seen[w] = rng.randint(0, top)
print(len(seen))
for w, c in seen.items():
    print(w, c)
