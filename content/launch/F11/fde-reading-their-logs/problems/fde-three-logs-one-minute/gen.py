import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from datetime import datetime, timedelta
seed, t, n, kind = A[0], A[1], A[2], A[3]
SAID = ["order 8841 accepted", "sent 8841", "WARN margin low", "ERROR no answer", "INFO ok", "queue 12:30:00 full", "\u20b9 1,200 blocked", "again 10-10-2026"]
TRACE = [" at Margin.check(line 41)", "Caused by: timeout", "\tat Rules.load(10-10-2026)", "", "10-10-26 09:15:00,000 old style", "2026-10-10T03:45:00Z not ours", " 10-10-2026 09:15:00,000 indented", "10-10-2026 09:15 limits"]
print(t)
for _ in range(t):
    if kind == "night":
        base = datetime(*rng.choice([(2026, 12, 31), (2028, 2, 28), (2028, 2, 29), (2027, 2, 28), (2026, 4, 30)]), 23, 59, 50)
    else:
        base = datetime(2026, rng.randint(1, 12), rng.randint(1, 28), 9, 15, 0)
    span = 20 if n < 100 else 900
    logs = {"gateway": [], "risk": [], "link": []}
    for name in logs:
        size = rng.randint(0, n) if n < 1000 else n
        # whole seconds often, so that all three meet in one millisecond
        ats = sorted(rng.randint(0, span) * 1000 + (0 if kind == "same" or name == "link" or rng.random() < 0.4 else rng.choice([1, 250, 999, rng.randint(0, 999)])) for _ in range(size))
        for i in range(1, len(ats)):
            if rng.random() < 0.1:
                ats[i - 1], ats[i] = ats[i], ats[i - 1]
        if name == "risk" and rng.random() < 0.4:
            logs[name] += [rng.choice(TRACE) for _ in range(rng.randint(1, 2))]
        for a in ats:
            here = base + timedelta(milliseconds=a)
            utc = here - timedelta(minutes=330)
            said = rng.choice(SAID)
            if name == "gateway":
                logs[name].append(json.dumps({"ts": (utc - datetime(1970, 1, 1)) // timedelta(milliseconds=1), "msg": said}))
            elif name == "risk":
                logs[name].append(here.strftime("%d-%m-%Y %H:%M:%S,") + "%03d " % (here.microsecond // 1000) + said)
                if rng.random() < (0.7 if kind == "trace" else 0.25):
                    logs[name] += [rng.choice(TRACE) for _ in range(rng.randint(1, 4))]
            else:
                logs[name].append(utc.strftime("%Y-%m-%dT%H:%M:%SZ ") + said)
    a = rng.randint(-2, span // 2)
    b = rng.randint(a + 1, span + 2)
    print(json.dumps({"logs": logs, "start": str(base + timedelta(seconds=a)), "end": str(base + timedelta(seconds=b))}))
