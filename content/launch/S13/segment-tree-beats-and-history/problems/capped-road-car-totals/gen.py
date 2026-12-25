import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, F, T, kind = A[1], A[2], A[3], A[4], A[5]
# k groups of g equal places; every third small test has groups of 2
g = 80 if n > 100 else 2 if n > 1 and A[0] % 3 == 0 else 1
k = n // g
n = k * g
print(k, g, q)
flow = arr(k, 0, F)
if kind == "stairs":
    flow.sort()
elif kind == "equal":
    flow = [F] * k
elif kind == "two":
    flow = [rng.choice([F, F // 2]) for _ in range(k)]
print(*flow)
step = max(1, min(F, 50000 // q))
clock = sorted(rng.randint(0, T) for _ in range(q))
if kind == "late":
    clock = [T] * q
    clock[0] = 0
for i, t in enumerate(clock):
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    if kind in ("stairs", "equal", "wide"):
        l, r = rng.randint(1, max(1, n // 40)), rng.randint(n - n // 40, n)
    roll = rng.random()
    if i == q - 1 or roll < 0.25:
        if kind == "wide" and rng.random() < 0.7:
            l = r = rng.randint(1, n)
        print(3, t, l, r)
    elif kind == "refill" and i % 2 or roll < (0.4 if kind == "stairs" else 0.5):
        print(2, t, l, r, rng.randint(1, step))
    elif kind == "stairs":
        print(1, t, l, r, F - F * i // q)
    elif kind == "refill":
        print(1, t, l, r, rng.randint(F * 3 // 4, F))
    else:
        print(1, t, l, r, rng.randint(F * (q - i) // (2 * q), F))
