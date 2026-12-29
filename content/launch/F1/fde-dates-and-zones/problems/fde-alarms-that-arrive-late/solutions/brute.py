import json
from datetime import datetime, timedelta

F = "%Y-%m-%d %H:%M:%S"

for _ in range(int(input())):
    case = json.loads(input())
    rows = [(a["id"], a["crane"], datetime.strptime(a["made"], F), datetime.strptime(a["arrived"], F)) for a in case["alarms"]]
    slow = {}
    for _, crane, made, arrived in rows:
        shift = arrived - made
        if all(m + shift <= r for _, c, m, r in rows if c == crane):
            slow[crane] = shift
    real = [m + slow[c] for _, c, m, _ in rows]
    late = [row[0] for row, r in zip(rows, real) if row[3] > r + timedelta(seconds=case["limit"])]
    seconds = {c: s.days * 86400 + s.seconds for c, s in slow.items()}
    print(json.dumps({"slow": seconds, "times": [str(r) for r in real], "late": late}, sort_keys=True))
