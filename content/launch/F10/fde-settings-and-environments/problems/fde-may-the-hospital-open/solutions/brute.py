import json
from datetime import date


def opening(case):
    day = date.fromisoformat(case["day"]).toordinal()
    names = [c["name"] for c in case["checks"]]
    alone = {}
    for c in case["checks"]:
        mine = [(r["day"], i, r["passed"]) for i, r in enumerate(case["results"]) if r["check"] == c["name"]]
        s = "not_done"
        if mine:
            when, _, passed = max(mine)
            age = day - date.fromisoformat(when).toordinal()
            s = "failed" if not passed else "passed" if age <= c["fresh_days"] else "too_old"
        if s != "passed" and c["may_waive"]:
            if any(w["check"] == c["name"] and w["until"] >= case["day"] for w in case["waivers"]):
                s = "waived"
        alone[c["name"]] = s
    states = dict(alone)
    table = {c["name"]: set(c["needs"]) for c in case["checks"]}
    for _ in names:
        for c in case["checks"]:
            if any(states[x] not in ("passed", "waived") for x in c["needs"]):
                states[c["name"]] = "waiting"
        for a in names:
            for b in list(table[a]):
                table[a] |= table[b]
    todo = [n for n in names if states[n] in ("not_done", "failed", "too_old")]
    held = {n: sum(n in table[a] for a in names) for n in todo}
    first = []
    while todo:
        best = todo[0]
        for n in todo:
            if held[n] > held[best]:
                best = n
        first.append(best)
        todo.remove(best)
    return {"go": all(s in ("passed", "waived") for s in states.values()), "states": states, "first": first}


for _ in range(int(input())):
    print(json.dumps(opening(json.loads(input())), sort_keys=True))
