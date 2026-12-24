import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, mode = A[1], A[2]
if mode == "heavy":
    w = arr(n, 3 * 10**8, 10**9)
    cap = rng.randint(2 * 10**9, 5 * 10**9)
    cap = max(cap, max(w))
elif mode == "free":
    w = arr(n, 1, 3)
    cap = 100
else:
    w = arr(n, 1, 30)
    cap = rng.randint(max(w), max(w) * 3)
pool = [(a, b) for a in range(1, n + 1) for b in range(a + 1, n + 1)]
rate = {"free": 0.0, "clash": 0.5, "heavy": 0.1}.get(mode, 0.15)
pairs = [p for p in pool if rng.random() < rate]
print(n, len(pairs), cap)
print(*w)
for p in pairs:
    print(*p)
