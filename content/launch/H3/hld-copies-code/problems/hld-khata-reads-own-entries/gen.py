import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, m, n, quiet, shops, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out, now, writes = [], 0, 0
true = [0] * (n + 1)
road = []
recent = "s1"
slow = [rng.random() < 0.4 for _ in range(n + 1)]
while len(out) < m:
    now += rng.choice([0, 0, 1, 1, 2, 3] if kind != "silent" else [0, 1, max(1, quiet // 3), quiet])
    x = rng.random()
    if x < 0.22:
        recent = f"s{rng.randint(1, shops)}"
        writes += 1
        out.append(f"write {now} {recent}")
    elif x < 0.58:
        r = rng.randint(1, n)
        if rng.random() < (0.3 if slow[r] else 0.8):
            true[r] = rng.randint(true[r], writes)
        road.append((r, true[r]))
        if kind != "late" or len(road) > 3:
            r, p = road.pop(rng.randrange(len(road)))
            out.append(f"report {now} {r} {p}")
    else:
        shop = recent if rng.random() < 0.5 else f"s{rng.randint(1, shops + 1)}"
        out.append(f"read {now} {shop}")
print(len(out) + 1)
print(n, quiet)
print("\n".join(out))
