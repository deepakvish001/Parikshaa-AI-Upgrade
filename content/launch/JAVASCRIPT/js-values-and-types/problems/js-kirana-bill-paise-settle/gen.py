import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, kind = A[1], A[2]
def money(p):
    return f"{p // 100}.{p % 100:02d}"
print(t)
left = 50000
for i in range(t):
    hi = {"small": 5, "tiny": 3, "exact": 6, "huge": 2000, "many": 25}[kind]
    n = 2000 if kind == "huge" else rng.randint(1, hi)
    n = max(1, min(n, left - (t - i - 1)))
    left -= n
    if kind == "tiny":
        pr = [rng.choice([1, 10, 20, 29, 30, 57, 70]) for _ in range(n)]
    elif kind == "huge":
        pr = [rng.randint(9000000, 10000000) for _ in range(n)]
    else:
        pr = [rng.randint(1, 100000) for _ in range(n)]
    s = sum(pr)
    mode = 0 if kind in ("exact", "tiny") and rng.random() < 0.7 else rng.randint(0, 3)
    paid = s if mode == 0 else s + rng.choice([1, 5, 10, 50, 100, 350]) if mode == 1 else max(0, s - rng.choice([1, 5, 10, 50, 100])) if mode == 2 else rng.randint(0, 2 * s)
    print(n, money(min(paid, 20000000000)))
    print(*[money(p) for p in pr])
