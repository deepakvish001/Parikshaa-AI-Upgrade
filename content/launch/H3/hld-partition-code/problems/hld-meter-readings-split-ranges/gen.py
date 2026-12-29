import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, m, limit, top, kind = A[0], A[1], A[2], A[3], A[4]
known, out, edge = [0], [], 0
for _ in range(m):
    r = rng.random()
    if kind == "rising":
        edge = min(top, edge + rng.randint(1, max(1, top // m)))
        x = edge
    else:
        x = rng.randint(0, top)
    if r < 0.6:
        if rng.random() < 0.08:
            x = rng.choice(known)
        known.append(x)
        out.append(f"add {x}")
    elif r < 0.85:
        if rng.random() < 0.7:
            x = min(top, max(0, rng.choice(known) + rng.choice([-1, 0, 0, 0, 1])))
        out.append(f"find {x}")
    else:
        low = rng.choice(known)
        out.append(f"scan {low} {min(top, low + rng.randint(0, max(1, top // 6 if m < 200 else top // 60)))}")
print(len(out) + 1)
print(limit)
print("\n".join(out))
