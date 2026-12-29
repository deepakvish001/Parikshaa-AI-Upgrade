import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
names = ["late", "cold", "missing", "wrong_item", "spilt", "payment", "rider", "unsafe_food", "chutney_less", "refund"]
print(t)
for _ in range(t):
    size = n if kind == "big" else rng.randint(0, n)
    use = rng.sample(names, rng.randint(1, len(names)))
    weight = [rng.choice([1, 2, 3, 6, 12]) for _ in use]
    fall = {k: rng.random() < (0.3 if kind == "hidden" else 0.5) for k in use}
    rows = []
    if kind == "ties":
        for k in use[:6]:
            m = rng.choice([1, 2, 3])
            pairs = [(True, False), (True, True), (False, False)] * m + [(True, False)] * rng.choice([0, 0, 1])
            rows += [{"kind": k, "old_ok": a, "new_ok": b} for a, b in pairs]
        rng.shuffle(rows)
    else:
        for k in rng.choices(use, weight, k=size):
            a = rng.random() < (0.85 if fall[k] else 0.55)
            b = rng.random() < (0.6 if fall[k] else 0.85)
            rows.append({"kind": k, "old_ok": a, "new_ok": b})
    print(json.dumps(rows))
