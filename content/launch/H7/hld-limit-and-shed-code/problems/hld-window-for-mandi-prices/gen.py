import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, limit, window, shops, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out, now = [], 0
for _ in range(n):
    if kind == "crowd":
        now += rng.choice([0, 0, 0, 1, max(1, window // max(1, limit * 2))])
    elif kind == "gaps":
        now += rng.choice([0, 0, 0, 0, 1, 1, 2, window + 1 if rng.random() < 0.4 else 0])
    else:
        now += rng.randint(0, max(1, window // max(1, limit)))
    now = min(now, 10**6)
    out.append(f"{'left' if rng.random() < 0.2 else 'ask'} {now} s{rng.randint(1, shops)}")
print(n + 1)
print(limit, window)
print("\n".join(out))
