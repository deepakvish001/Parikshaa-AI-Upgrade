import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, kind = A[0], A[1], A[2]
print(t)
for _ in range(t):
    v = rng.choice({"mix": [None, "1", "1.4", "2", "2.1", "2.0", "3", "10.2", "20"], "two": ["2", "2.1", "2.10"], "one": [None, "1", "1.4", "1.10"], "odd": ["3", "10", "10.2", "11.1", "12", "20", "21.3", "0.9", "2", "1.2"]}[kind])
    main_number = "1" if v is None else v.split(".")[0]
    name = "%s-%05d" % (rng.choice(["BX", "HP", "कं"]), rng.randint(0, 99999))
    like = main_number if main_number in ("1", "2") else rng.choice(["1", "2"])
    if like == "1":
        r = {"wagon": name, "state": rng.choice("AMH"), "km_left": rng.choice([0, 1, rng.randint(0, 4000)]), "eta": "%02d:%02d" % (rng.choice([0, 9, 14, 23]), rng.choice([0, 5, 8, 59])), "seal": rng.choice(["OK", "CUT"])}
        soft = ["km_left", "eta", "seal"]
    else:
        k = rng.choice([0, 0, 1, 2, rng.randint(1, 10)])
        r = {"wagon": {"no": name, "type": "open"}, "status": rng.choice(["ARRIVED", "MOVING", "HELD"]), "left_m": rng.choice([0, 1, 400, 999, 1000, 1001, rng.randint(0, 4000) * 1000, rng.randint(0, 4000000)]), "eta_min": rng.choice([0, 1, 1439, rng.randint(0, 1439)]), "seals": [{"no": "S%d" % i, "intact": rng.random() < 0.75} for i in range(k)]}
        soft = ["left_m", "eta_min", "seals"]
    for s in soft:
        if rng.random() < 0.15:
            r[s] = None
        elif rng.random() < 0.15:
            del r[s]
    if v is not None:
        r["version"] = v
    if rng.random() < 0.3:
        r["speed"] = rng.randint(0, 90)
    print(json.dumps(r))
