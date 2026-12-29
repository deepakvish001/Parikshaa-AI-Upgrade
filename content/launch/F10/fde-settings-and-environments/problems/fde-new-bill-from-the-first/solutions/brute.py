import json
from datetime import datetime, timedelta

FORM = "%Y-%m-%d %H:%M"


def on_day(day, first, last):
    return first <= day and (last is None or day <= last)


def state(flag, hospital, now):
    name = hospital["name"]
    if name in flag["force"]:
        return {"on": flag["force"][name], "next": None}
    first = flag["own_from"][name] if name in flag["own_from"] else flag["from"]
    if first is None or (flag["only"] is not None and flag["only"].count(name) == 0):
        return {"on": False, "next": None}
    here = datetime.strptime(now, FORM) + timedelta(minutes=hospital["offset"])
    today = here.date().isoformat()
    on = on_day(today, first, flag["until"])
    midnight = datetime.combine(here.date(), datetime.min.time())
    stop = max(first, flag["until"] or first)
    while midnight.date().isoformat() <= stop:
        midnight += timedelta(days=1)
        if on_day(midnight.date().isoformat(), first, flag["until"]) != on:
            return {"on": on, "next": (midnight - timedelta(minutes=hospital["offset"])).strftime(FORM)}
    return {"on": on, "next": None}


for _ in range(int(input())):
    c = json.loads(input())
    print(json.dumps(state(c["flag"], c["hospital"], c["now"]), sort_keys=True))
