import json
from datetime import datetime, timedelta

NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

for _ in range(int(input())):
    c = json.loads(input())
    rest = [NAMES.index(w) for w in c["weekend"]]
    out = []
    for order in c["orders"]:
        at = datetime.strptime(order["at"], "%Y-%m-%d %H:%M")
        days = [at + timedelta(days=k) for k in range(260)]
        open_days = []
        for d in days:
            off = [h for h in c["holidays"] if h["on"] == d.strftime("%Y-%m-%d") and h["site"] in ("all", c["site"])]
            if d.weekday() not in rest and not off:
                open_days.append(d)
            if len(open_days) == order["days"] + 2:
                break
        late = at.strftime("%H:%M") > c["cutoff"]
        if late and open_days[0] == at:
            open_days.pop(0)
        out.append(open_days[order["days"]].strftime("%Y-%m-%d"))
    print(json.dumps(out))
