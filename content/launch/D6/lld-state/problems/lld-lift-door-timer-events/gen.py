import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
pool = ["left", "right", "goods", "staff"][: {"one": 1, "beam": 2}.get(kind, 4)]
big = kind == "large"
rows, size, beam = [], {}, {}
for d in pool:
    size[d] = (rng.randint(1, 100), rng.randint(1, 100)) if big else (rng.randint(2, 4), rng.randint(2, 6))
    beam[d] = False
    rows.append(f"door {d} {size[d][0]} {size[d][1]}")
while len(rows) < q - 2:
    d = rng.choice(pool)
    travel, hold = size[d]
    x = rng.random()
    if x < (0.35 if kind == "beam" else 0.12):
        # somebody runs into the closing door again and again
        plan = [f"call {d}", f"wait {travel}"]
        for _ in range(rng.randint(1, 4)):
            plan += [f"close {d}", f"block {d}"]
            if rng.random() < 0.85:
                plan.append(f"clear {d}")
            plan.append(f"wait {travel}")
        plan += [f"state {d}", f"motor {d}"]
        if rng.random() < 0.5:
            plan.append(f"reset {d}")
        rows += plan[: q - 2 - len(rows)]
        beam[d] = rows[-1].startswith("block") or beam[d]
    elif x < 0.42:
        rows.append(f"wait {rng.choice([1, 1, 2, 3, travel, hold, rng.randint(1, 1000 if big else 9)])}")
    elif x < 0.58:
        rows.append(f"call {d}")
    elif x < 0.64:
        rows.append(f"close {d}")
    elif x < 0.76:
        beam[d] = not beam[d]
        rows.append(f"{'block' if beam[d] else 'clear'} {d}")
    elif x < 0.79:
        rows.append(f"reset {d}")
    elif x < 0.92:
        rows.append(f"state {d}")
    else:
        rows.append(f"motor {d}")
d = rng.choice(pool)
rows += [f"state {d}", f"motor {d}"]
print(q)
print("\n".join(rows))
