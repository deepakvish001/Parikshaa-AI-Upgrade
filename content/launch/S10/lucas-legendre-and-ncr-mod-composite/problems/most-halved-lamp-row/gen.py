import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
T = 10**18
small = [2, 3, 5, 7]
def power_near(p, delta, limit):
    q = p
    top = 1
    while q <= limit:
        q *= p
        top += 1
    return max(0, p ** rng.randint(1, top - 1) + delta)
if kind == "small":
    rows = [(rng.randint(0, 120), rng.choice(small + [11, 13])) for _ in range(rng.randint(1, 8))]
elif kind == "powers":
    rows = []
    for _ in range(rng.randint(1, 8)):
        p = rng.choice(small)
        rows.append((power_near(p, rng.randint(-3, 3), 200), p))
elif kind == "nines":
    rows = []
    for _ in range(rng.randint(1, 8)):
        p = rng.choice([2, 3, 5])
        low = p ** rng.randint(1, 3)
        rows.append((low * rng.randint(1, 6) - 1, p))
elif kind == "large":
    rows = [(rng.randint(0, T), rng.choice([2, 3, 5, 31607, 999983, 999999937])) for _ in range(20000)]
elif kind == "near":
    rows = []
    for _ in range(20000):
        p = rng.choice([2, 3, 5, 7, 999983])
        rows.append((min(T, power_near(p, rng.randint(-3, 1), T)), p))
else:
    rows = []
    for _ in range(20000):
        p = rng.choice([2, 3, 5, 7])
        low = power_near(p, 0, 10**9)
        rows.append((low * rng.randint(1, T // low) - 1, p))
print(len(rows))
for r in rows:
    print(*r)
