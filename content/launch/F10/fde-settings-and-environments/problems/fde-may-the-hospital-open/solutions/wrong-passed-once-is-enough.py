import json
from datetime import date


def go_live(checks, results, waivers, day):
    by_name = {c["name"]: c for c in checks}
    latest = {}
    for r in results:
        seen = latest.get(r["check"])
        if seen is None or (r["passed"], r["day"]) >= (seen["passed"], seen["day"]):
            latest[r["check"]] = r
    excused = {w["check"] for w in waivers if w["until"] >= day}
    states, needed = {}, {}

    def settle(name):
        if name in states:
            return
        c, below = by_name[name], set()
        for other in c["needs"]:
            settle(other)
            below |= {other} | needed[other]
        needed[name] = below
        r = latest.get(name)
        if r is None:
            own = "not_done"
        elif not r["passed"]:
            own = "failed"
        else:
            age = (date.fromisoformat(day) - date.fromisoformat(r["day"])).days
            own = "passed" if age <= c["fresh_days"] else "too_old"
        if any(states[other] not in ("passed", "waived") for other in c["needs"]):
            states[name] = "waiting"
        elif own != "passed" and c["may_waive"] and name in excused:
            states[name] = "waived"
        else:
            states[name] = own

    for c in checks:
        settle(c["name"])
    first = [c["name"] for c in checks if states[c["name"]] in ("not_done", "failed", "too_old")]
    first.sort(key=lambda name: -sum(name in below for below in needed.values()))
    return {"go": all(s in ("passed", "waived") for s in states.values()), "states": states, "first": first}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        answer = go_live(case["checks"], case["results"], case["waivers"], case["day"])
        print(json.dumps(answer, sort_keys=True))


main()
