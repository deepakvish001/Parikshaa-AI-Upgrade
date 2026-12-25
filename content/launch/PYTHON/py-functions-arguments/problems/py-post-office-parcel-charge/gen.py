import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
W = A[3] if len(A) > 3 else 100000
lines = [str(q)]
for _ in range(q):
    k = rng.randint(1, 5)
    if kind == "plain": k = 1
    if kind == "full": k = rng.choice([4, 5])
    if kind == "named": k = rng.choice([3, 5])
    w = rng.randint(1, W)
    small = kind == "zero"
    r = rng.choice([0, 7, 2]) if small else rng.randint(0, 1000)
    f = rng.choice([0, 2, 7]) if small else rng.randint(0, 1000)
    if k == 1: lines.append(f"1 {w}")
    elif k == 2: lines.append(f"2 {w} {r}")
    elif k == 3: lines.append(f"3 {w} {f}")
    else: lines.append(f"{k} {w} {r} {f}")
print("\n".join(lines))
