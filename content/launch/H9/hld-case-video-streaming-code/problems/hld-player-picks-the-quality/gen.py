import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, k, calm, kind = A[0], A[1], A[2], A[3], A[4]
rates = [rng.randint(2, 5) * 100]
while len(rates) < k:
    rates.append(min(20000 - k + len(rates), rates[-1] * rng.choice([15, 18, 20, 25]) // 10))
secs = rng.randint(2, 6)
low = rng.choice([0, 1, 1, 2]) * secs * 500
high = low + rng.choice([1, 2, 3]) * secs * 1000
nets, at = [], 0
parts = max(1, n // (12 if kind == "steady" else 4))
for i in range(parts):
    base = rng.choice(rates)
    f = {"steady": [14, 20, 30], "dips": [4, 8, 13, 20, 40], "poor": [3, 6, 9, 13, 16]}.get(kind, [5, 10, 13, 16, 30])
    nets.append(f"net {at} {max(50, min(100000, base * rng.choice(f) // 10))}")
    at += rng.randint(1, 5) * secs * (700 if kind != "steady" else 3000)
out = []
top = k - 1
for i in range(n):
    if rng.random() < 0.25:
        top = rng.choice([k - 1, k - 1, rng.randrange(k)])
    wait = rng.choice([0, 0, 0, 0, rng.randint(1, 900), secs * 500] + ([secs * 2000] if kind == "waits" else []))
    out.append(f"piece {wait} {top}")
print(2 + len(nets) + len(out))
print(secs, low, high, calm)
print(*rates)
print("\n".join(nets + out))
