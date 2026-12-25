import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, mode = A[1], A[2], A[3]
size = A[4]
if mode == "rise":
    change = [rng.randint(size // 2, size) for _ in range(n)]
elif mode == "flat":
    change = [rng.choice([-size, size]) for _ in range(n)]
else:
    change = [rng.randint(-size, size) for _ in range(n)]
total = 0
high = 0
for c in change:
    total += c
    high = max(high, total)
if mode == "never":
    asks = [rng.randint(high + 1, 10**9) for _ in range(q)]
else:
    asks = [rng.randint(1, max(1, high + high // 10 + 2)) for _ in range(q)]
print(n, q)
print(*change)
print(*asks)
