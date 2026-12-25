import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, skip = A[1], A[2], A[3]
print(n, k)
codes = list(range(1, k + 1))
if skip and k > 1:
    codes.remove(rng.randint(1, k))
if n >= len(codes):
    sale = codes + [rng.choice(codes) for _ in range(n - len(codes))]
    rng.shuffle(sale)
else:
    sale = [rng.choice(codes) for _ in range(n)]
print(*sale)
