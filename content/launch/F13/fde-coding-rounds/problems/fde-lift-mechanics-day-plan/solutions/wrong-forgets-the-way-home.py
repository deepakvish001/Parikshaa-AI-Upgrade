import json


def minutes(text):
    return int(text[:2]) * 60 + int(text[3:])


def clock(n):
    return f"{n // 60:02d}:{n % 60:02d}"


def plan_day(calls, mechanics, travel):
    stops = {}  # name -> [begin, end, area, id], the base first and last
    for m in mechanics:
        a, b = minutes(m["from"]), minutes(m["to"])
        stops[m["name"]] = [(a, a, m["base"], None), (b, b, m["base"], None)]
    left = []
    for call in sorted(calls, key=lambda c: (not c["stuck"], c["to"], c["id"])):
        able = [m["name"] for m in mechanics if call["skill"] in m["skills"]]
        area, fits = call["area"], []
        for name in able:
            day = stops[name]
            for i in range(1, len(day)):
                before, after = day[i - 1], day[i]
                there, onward = travel[before[2]][area], travel[area][after[2]] if after[3] else 0
                begin = max(minutes(call["from"]), before[1] + there)
                end = begin + call["minutes"]
                if begin <= minutes(call["to"]) and end + onward <= after[0]:
                    detour = there + onward - travel[before[2]][after[2]]
                    fits.append((begin, detour, name, i, end))
        if fits:
            begin, _, name, i, end = min(fits)
            stops[name].insert(i, (begin, end, area, call["id"]))
        else:
            left.append({"id": call["id"], "why": "time" if able else "skill"})
    days = {name: [[s[3], clock(s[0])] for s in day[1:-1]] for name, day in stops.items()}
    return {"days": days, "left": left}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(plan_day(case["calls"], case["mechanics"], case["travel"]), sort_keys=True))


main()
