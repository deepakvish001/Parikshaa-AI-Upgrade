import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
names = ["room_type", "nights", "guests", "guest_name", "breakfast", "floor", "arrival", "bed", "late_checkout", "phone", "extra_beds", "language", "pickup", "city", "cots"]
strange = ["discount", "vip", "price", "note", "Nights", "room"]
def rule():
    k = rng.choice(["string", "integer", "integer", "boolean"])
    r = {"type": k}
    if rng.random() < 0.55:
        r["required"] = rng.random() < 0.9
    if k == "integer":
        p = rng.random()
        if p < 0.25:
            r["allowed"] = sorted(rng.sample(range(0, 6), rng.randint(1, 4)))
        elif p < 0.9:
            lo = rng.choice([0, 1, 1, 2])
            if rng.random() < 0.85: r["min"] = lo
            if rng.random() < 0.85: r["max"] = lo + rng.randint(0, 6)
    if k == "string" and rng.random() < 0.6:
        r["allowed"] = rng.sample(["single", "twin", "deluxe", "none", "all", ""], rng.randint(1, 4))
    return r
def good(r):
    if "allowed" in r: return rng.choice(r["allowed"])
    if r["type"] == "string": return rng.choice(["Asha", "2027-01-04", "Zoë", "", "204"])
    if r["type"] == "boolean": return rng.random() < 0.5
    return rng.randint(r.get("min", 0), r.get("max", r.get("min", 0) + 5))
def bad(r):
    if kind == "edge" and r["type"] == "integer":
        c = [0, True, False]
        if "min" in r: c += [r["min"] - 1, r["min"]] * 2
        if "max" in r: c += [r["max"] + 1, r["max"]] * 2
        return rng.choice(c)
    return rng.choice([None, 0, True, False, "", "2", 2.0, 2.5, "Twin", [1], {}, -1, 99, "suite", 1])
for _ in range(t):
    schema = {x: rule() for x in rng.sample(names, rng.randint(0, min(n, len(names))))}
    args = {}
    for x, r in schema.items():
        p = rng.random()
        if p < 0.12:
            continue
        args[x] = good(r) if p < (0.85 if kind == "nearly" else 0.45) else bad(r)
    if rng.random() < 0.4:
        args[rng.choice(strange)] = rng.choice([10, None, True, "yes", 0])
    items = list(args.items())
    rng.shuffle(items)
    print(json.dumps({"schema": schema, "args": dict(items)}))
