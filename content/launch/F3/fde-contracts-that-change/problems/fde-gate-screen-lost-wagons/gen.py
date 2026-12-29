import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, kind = A[0], A[1], A[2]
print(t)
values = {"w": ["BX-41207", "BX-41208", "HP-00917", "TR-7", "0", "नागपुर-12", "कोरबा-3"], "m": [0, 0, 0, 1, 15, 45, 720, 5000], "y": [True, False, False]}
for _ in range(t):
    r = {}
    for new, old, k in (("wagon_no", "wagon", "w"), ("late_min", "delay_min", "m"), ("is_loaded", "loaded", "y")):
        way = rng.choice({"mix": ["new", "old", "both", "none", "null", "nullnew"], "both": ["both"], "null": ["null", "nullnew", "nullold", "none"], "old": ["old", "old", "nullnew"]}[kind])
        v = values[k]
        if way in ("new", "both"):
            r[new] = rng.choice(v)
        if way in ("old", "both", "nullnew"):
            r[old] = rng.choice(v)
        if way in ("null", "nullnew"):
            r[new] = None
        if way in ("null", "nullold"):
            r[old] = None
    if rng.random() < 0.4:
        r["zone"] = rng.choice(["east", "west", "late_min"])
    keys = list(r)
    rng.shuffle(keys)
    print(json.dumps({k: r[k] for k in keys}))
