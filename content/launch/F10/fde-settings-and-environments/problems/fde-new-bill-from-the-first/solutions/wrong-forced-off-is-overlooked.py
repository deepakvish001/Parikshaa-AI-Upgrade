import json
from datetime import datetime, timedelta


def flag_state(flag, hospital, now):
    name = hospital["name"]
    if flag["force"].get(name):
        return {"on": flag["force"][name], "next": None}
    first = flag["own_from"].get(name, flag["from"])
    if first is None or (flag["only"] is not None and name not in flag["only"]):
        return {"on": False, "next": None}

    def midnight(day):
        return datetime.strptime(day, "%Y-%m-%d") - timedelta(minutes=hospital["offset"])

    time = datetime.strptime(now, "%Y-%m-%d %H:%M")
    start, end = midnight(first), None
    if flag["until"] is not None:
        end = midnight(flag["until"]) + timedelta(days=1)
        if end <= start:
            return {"on": False, "next": None}
    if time < start:
        on, change = False, start
    elif end is None or time < end:
        on, change = True, end
    else:
        on, change = False, None
    return {"on": on, "next": change.strftime("%Y-%m-%d %H:%M") if change else None}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(flag_state(case["flag"], case["hospital"], case["now"]), sort_keys=True))


main()
