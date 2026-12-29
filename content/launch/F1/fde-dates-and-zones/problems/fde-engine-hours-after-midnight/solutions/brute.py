import json
from datetime import datetime, timedelta, timezone

for _ in range(int(input())):
    case = json.loads(input())
    found = {}
    for run in case["runs"]:
        zone = timezone(timedelta(minutes=case["offsets"][run["site"]]))
        a, b = [datetime.fromisoformat(x.replace("Z", "+00:00")) for x in (run["start"], run["end"] or case["now"])]
        first = a.astimezone(zone).replace(hour=0, minute=0)
        for k in range(12):
            lo = max(a, first + timedelta(days=k))
            hi = min(b, first + timedelta(days=k + 1))
            if hi > lo:
                key = (run["site"], (first + timedelta(days=k)).strftime("%Y-%m-%d"))
                found.setdefault(key, []).append(int((hi - lo).total_seconds()) // 60)
    print(json.dumps([{"site": s, "day": d, "minutes": sum(v)} for (s, d), v in sorted(found.items())], sort_keys=True))
