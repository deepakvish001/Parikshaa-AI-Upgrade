import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
names = ["nights", "guests", "room", "breakfast", "guest_name", "floor", "late_checkout", "phone", "extra_beds", "bed", "pickup", "bill_no", "cots", "arrival_hour", "quiet"]
numbers = ["2", " 2 ", "-1", "07", "0", "-0", "2.0", "2.9", "+3", "1_000", "1,000", "३", "²", "two", "", " ", "-", "--2", "- 2", "1e3", "12 000", "999999999"]
bools = ["true", "false", "True", " FALSE ", "yes", "no", "1", "0", "tru", "", "false.", "haan"]
real = [2.0, 2.9, 0.0, -3.0, 1e3, 0.5, 10.25]
def value(k):
    p = rng.random()
    if p < 0.25:
        return {"integer": rng.choice([0, 1, 2, 204, -5]), "string": rng.choice(["204", "Asha", "", " x ", "Zoë"]), "boolean": rng.random() < 0.5}[k]
    if kind == "numbers" or (k == "integer" and p < 0.75):
        return rng.choice(numbers + real)
    if k == "boolean" and p < 0.75:
        return rng.choice(bools)
    return rng.choice([None, True, False, 0, 1, 204, -7, 2.0, 2.5, "true", "2", [], [2], {}, {"n": 2}])
for _ in range(t):
    picked = rng.sample(names, rng.randint(0, min(n, len(names))))
    kinds = {"numbers": ["integer", "integer", "string"], "yesno": ["boolean", "boolean", "integer"]}.get(kind, ["integer", "string", "boolean"])
    types = {x: rng.choice(kinds) for x in picked}
    args = {x: value(types[x]) for x in picked if rng.random() < 0.9}
    print(json.dumps({"types": types, "args": args}))
