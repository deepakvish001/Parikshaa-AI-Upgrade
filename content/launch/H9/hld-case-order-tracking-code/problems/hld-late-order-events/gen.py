import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, orders, wait, limit, kind = A[0], A[1], A[2], A[3], A[4], A[5]
steps = ["placed", "accepted", "cooked", "picked", "delivered"]
pool, names = [], rng.sample(range(1, 40 * n + 40), 3 * n + 40)
span = {"ties": 1, "slow": 30}.get(kind, 8)
last_start = max(1, n * (1 if kind == "ties" else 3) // 2)
for o in range(1, orders + 1):
    t = rng.randint(0, last_start) if orders > 1 else 0
    events = []
    for s in steps:
        if rng.random() < 0.93:
            events.append((s, t))
        t += rng.randint(0, span)
    if rng.random() < 0.45:
        events.append(("cancelled", rng.choice(events)[1] + rng.randint(0, 2) if events else t))
    while rng.random() < 0.35 or (orders == 1 and len(events) < n // 2):
        events.append((rng.choice(steps + ["cancelled"]), t - rng.randint(0, min(t, 4 * span))))
    for s, at in events:
        late = rng.choice([0, 0, 0, 1, span, wait // 2, wait, 2 * wait]) if rng.random() < 0.6 else 0
        id = names.pop() if names else 0
        if id == 0:
            break
        pool.append((at + late, rng.random(), id, o, s, at))
        if rng.random() < 0.15:
            pool.append((at + late + rng.choice([0, 1, wait, 2 * wait]), rng.random(), id, o, s, at))
pool.sort()
out = []
for now, _r, id, o, s, at in pool:
    if len(out) >= n - 2:
        break
    out.append(f"event {now} {id} {o} {s} {at}")
    if rng.random() < 0.4:
        out.append(f"status {o if rng.random() < 0.8 else rng.randint(1, orders + 1)}")
for o in range(1, orders + 1):
    if len(out) < n:
        out.append(f"status {o}")
print(len(out) + 1)
print(wait, limit)
print("\n".join(out))
