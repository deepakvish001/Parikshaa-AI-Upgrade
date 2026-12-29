import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from datetime import datetime, timedelta
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    limits = {"Kota": rng.choice([0, 50, 100, 1000]), "Nagpur": rng.choice([60, 100]), "सीकर": 80}
    hold = rng.choice([1, 60, 300, 3600])
    now = datetime(2027, rng.randint(1, 12), 28, 18, 0) + timedelta(days=rng.randint(0, 3))
    if kind == "midnight":
        first = datetime(2027, rng.randint(2, 12), 1)
        now = first - timedelta(hours=5, minutes=30, seconds=rng.randint(0, 2 * hold + 5))
    events, running, names = [], [], []
    text = lambda: now.strftime("%Y-%m-%dT%H:%M:%SZ")
    for i in range(rng.randint(0 if n < 50 else n // 2, n)):
        jump = [0, 0, 1, hold // 2, hold - 1, hold]
        if kind == "mix":
            jump += [hold + 1, 40000]
        now += timedelta(seconds=rng.choice(jump))
        r = rng.random()
        centre = rng.choice(["Kota", "Kota", "Nagpur", "सीकर", "Agra"])
        if r < 0.4 or not names:
            call = "c%d" % (len(names) + 1)
            e = ["start", call, centre, text(), rng.choice([10, 20, 50, 60, 100, rng.randint(1, 120)])]
            names.append(e)
            running.append(call)
            events.append(e)
        elif r < 0.5:
            old = rng.choice(names[-4:])
            events.append(["start", old[1], old[2], text(), old[4]])
        elif r < 0.72:
            if running and rng.random() < 0.85:
                call = running.pop(rng.randrange(len(running)) if rng.random() < 0.5 else -1)
            else:
                call = rng.choice([names[-1][1], "nobody"])
            events.append(["finish", call, rng.choice([0, 5, 20, 50, rng.randint(0, 130)])])
        elif r < 0.78:
            events.append(["top_up", centre, text(), rng.choice([10, 50, 200])])
        else:
            events.append(["left", centre, text()])
    print(json.dumps({"limits": limits, "hold": hold, "events": events}))
