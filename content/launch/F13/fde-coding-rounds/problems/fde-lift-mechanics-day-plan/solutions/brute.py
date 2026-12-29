import json


def m(text):
    return 60 * int(text[:2]) + int(text[3:])


def detour(day, base, lo, hi, call, s, travel):
    """The detour if the work begins at s, or None."""
    before = [v for v in day if v[0] <= s]
    after = [v for v in day if v[0] > s]
    came_from, free = (before[-1][2], before[-1][1]) if before else (base, lo)
    goes_to, wanted = (after[0][2], after[0][0]) if after else (base, hi)
    if free + travel[came_from][call["area"]] > s:
        return None
    if s + call["minutes"] + travel[call["area"]][goes_to] > wanted:
        return None
    return travel[came_from][call["area"]] + travel[call["area"]][goes_to] - travel[came_from][goes_to]


for _ in range(int(input())):
    c = json.loads(input())
    travel, men = c["travel"], sorted(c["mechanics"], key=lambda x: x["name"])
    days, left = {x["name"]: [] for x in men}, []
    queue = sorted(c["calls"], key=lambda x: x["id"])
    queue.sort(key=lambda x: m(x["to"]))
    queue = [x for x in queue if x["stuck"]] + [x for x in queue if not x["stuck"]]
    for call in queue:
        able = [x for x in men if call["skill"] in x["skills"]]
        done = False
        for s in range(m(call["from"]), m(call["to"]) + 1):
            best = None
            for x in able:
                d = detour(days[x["name"]], x["base"], m(x["from"]), m(x["to"]), call, s, travel)
                if d is not None and (best is None or d < best[0]):
                    best = (d, x["name"])
            if best:
                days[best[1]].append((s, s + call["minutes"], call["area"], call["id"]))
                days[best[1]].sort()
                done = True
                break
        if not done:
            left.append({"id": call["id"], "why": "time" if able else "skill"})
    shown = {k: [[v[3], "%02d:%02d" % divmod(v[0], 60)] for v in day] for k, day in days.items()}
    print(json.dumps({"days": shown, "left": left}, sort_keys=True))
