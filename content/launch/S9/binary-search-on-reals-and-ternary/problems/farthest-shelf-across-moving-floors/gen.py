import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind in ("small", "equal_speed", "one_fast", "short", "none", "twins"):
    z = [(rng.randint(1, 9), rng.randint(1, 6)) for _ in range(n)]
    if kind == "equal_speed":
        s = rng.randint(1, 6)
        z = [(a, s) for a, _ in z]
    elif kind == "one_fast":
        z = [(a, 1) for a, _ in z[1:]] + [(z[0][0], 20)]
    elif kind == "twins":
        z = [z[0]] * n
else:
    if kind == "slow_fast":
        z = [(rng.randint(900, 1000), 1 if i % 2 else 1000) for i in range(n)]
    elif kind == "near_fast":
        z = [(rng.randint(1, 1000), rng.randint(997, 1000)) for i in range(n)]
    elif kind == "thin_fast":
        z = [(1000, rng.randint(1, 10)) for i in range(n - 1)] + [(1, 1000)]
    elif kind == "deep":
        z = [(1000, 1000) for i in range(n)]
    elif kind == "heavy":
        z = [(rng.randint(500, 1000), rng.randint(1, 3)) for i in range(n)]
    else:
        z = [(rng.randint(1, 1000), rng.randint(1, 1000)) for _ in range(n)]
rng.shuffle(z)
base = sum(a / s for a, s in z)
if kind == "none":
    T = max(1, int(base) - rng.randint(0, 3))
elif kind == "short":
    T = int(base) + 1
elif kind in ("small", "equal_speed", "one_fast", "twins"):
    T = int(base) + rng.randint(1, 40)
elif kind == "heavy":
    T = max(1, min(10**7, int(base) // 2))
else:
    T = rng.choice([10**7, min(10**7, int(base) + rng.randint(1, 10**5))])
    if kind in ("thin_fast", "slow_fast", "near_fast"):
        T = 10**7
if abs(T - base) < 0.001:
    T += 1
print(n, T)
for a, s in z:
    print(a, s)
