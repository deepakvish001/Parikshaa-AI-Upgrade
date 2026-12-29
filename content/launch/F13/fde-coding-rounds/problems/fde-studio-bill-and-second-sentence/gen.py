import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
BANDS = ["Dhulo", "Tin Taal", "Megh", "Ruṣṭa", "Bus No. 9"]
BEFORE = ["2026-02-11", "2026-03-30", "2026-03-31"]
AFTER = ["2026-04-01", "2026-04-02", "2026-05-05"]


def clock(x):
    return "%02d:%02d" % (x // 60, x % 60)


print(t)
for _ in range(t):
    days = rng.sample(["2026-03-28", "2026-04-03", "2026-05-09", "2026-05-10", "2026-06-01"], 1 if kind == "day" else rng.randint(1, 3))
    bands = rng.sample(BANDS, 1 if kind == "day" else rng.randint(1, 3 if n < 50 else 5))
    sessions = []
    for i in rng.sample(range(1, 1000), rng.randint(0 if n < 50 else n, n)):
        start = rng.choice([540, 600, 1020, 1050, 1065, 1070, 1079, 1080, 1200, 1305, 1319, 1320, rng.randint(420, 1380)])
        length = rng.choice([1, 14, 15, 16, 30, 45, 46, 60, 90, 120, 180, rng.randint(1, 240)])
        s = {"id": "S-%d" % i, "band": rng.choice(bands), "day": rng.choice(days), "from": clock(start), "to": clock(min(1439, start + length)), "rate": rng.choice([40000, 60000, 33333, 25001, 1, 2, 3, 5]), "booked": rng.choice(BEFORE if rng.random() < 0.5 else AFTER)}
        if rng.random() < (0.5 if kind == "moved" else 0.2):
            s["moved"] = rng.choice([d for d in BEFORE + AFTER if d >= s["booked"]])
        sessions.append(s)
    first = rng.choice([1080, 1080, 1080, 1050, 1070])
    most = rng.choice([150000, 100000, 50000, 60000, 0, 100000000] if kind != "day" else [150000, 90000, 75000, 20000])
    print(json.dumps({"sessions": sessions, "change": {"from": "2026-04-01", "evening": [clock(first), clock(rng.choice([1320, 1320, 1200]))], "most": most}}))
