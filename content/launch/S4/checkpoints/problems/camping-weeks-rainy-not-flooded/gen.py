import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, hi, dry_part = A[1], A[2], A[3], A[4]
k = min(k, n)
a = [0 if rng.randrange(100) < dry_part else rng.randint(1, hi) for _ in range(n)]
start = rng.randint(0, n - k)
part = a[start:start + k]
w = max(0, sum(1 for x in part if x > 0) - rng.randrange(2))
s = sum(part) + rng.randrange(3) * hi // 2
print(n, k, w, s)
print(*a)
