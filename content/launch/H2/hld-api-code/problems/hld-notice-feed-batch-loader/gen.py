import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, limit, people, kind = A[0], A[1], A[2], A[3], A[4]
keys = [f"p{i}" for i in range(1, people + 1)]
rng.shuffle(keys)
out, k, asked = [], 0, 0
for key in keys:
    if rng.random() < 0.7 and len(out) < n // 3:
        out.append(f"set {key} N{rng.randint(1, 999)}")
per = {"busy": 30, "bulk": 400}.get(kind, 6)
while len(out) < n:
    r = rng.random()
    if asked and r < 1 / per or len(out) == n - 1:
        if rng.random() < 0.35 and len(out) < n - 1:
            out.append(f"fail {rng.randint(1, max(1, min(asked, people) // limit + 1))}")
        out.append("tick")
        asked = 0
        if rng.random() < 0.3 and len(out) < n:
            out.append("tick")
    elif r > 0.93:
        out.append(f"set {rng.choice(keys)} N{rng.randint(1, 999)}" if rng.random() < 0.6 else f"drop {rng.choice(keys)}")
    else:
        k += 1
        asked += 1
        more = " " + rng.choice(keys) if rng.random() < (0.6 if kind == "chain" else 0.25) else ""
        out.append(f"ask n{k} {rng.choice(keys)}{more}")
print(len(out) + 1)
print(limit)
print("\n".join(out))
