import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, top, kind = A[0], A[1], A[2], A[3], A[4]
THINGS = ["Dancing figure", "Bronze bell", "Oil lamp", "\u0918\u0902\u091f\u0940", "Small bull", "Water pot"]
print(t)
for case in range(t):
    up = top if kind == "wide" else rng.randint(1, top)
    records = sorted(rng.sample(range(1, up + 1), min(up, n if kind == "wide" else rng.randint(0, n))))
    m = min(len(records), rng.choice([0, 1, 1, 2, 2, 3, 5]) if kind != "wide" else rng.randint(20, 40))
    if kind == "side" and records:
        at = rng.randint(0, len(records) - m)
        gone = set(records[at:at + m])
    else:
        gone = set(rng.sample(records, m))
    closed = {no for no in gone if rng.random() < 0.4}
    copy = [no for no in records if no not in gone]
    if copy and (kind == "twice" or rng.random() < 0.3):
        near = [no for no in copy if any(abs(no - g) < 4 for g in gone)] or copy
        copy += [rng.choice(near) for _ in range(m if kind == "twice" else rng.randint(1, 3))]
    copy = copy[:450]
    if rng.random() < 0.5:
        rng.shuffle(copy)
    print(json.dumps({"top": up, "museum": [no for no in records if no not in closed], "closed": sorted(closed), "copy": [{"no": no, "title": rng.choice(THINGS)} for no in copy]}))
