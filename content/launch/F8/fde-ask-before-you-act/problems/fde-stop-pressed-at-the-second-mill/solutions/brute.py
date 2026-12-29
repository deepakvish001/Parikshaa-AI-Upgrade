import json


def play(case):
    stop = case["stop"] if case["stop"] is not None else float("inf")
    clock, report, truth = 0, {}, {}
    for m in case["mills"]:
        state, knocks, filled, seals, has = "knock", 0, 0, 0, False
        while state in ("knock", "fill", "seal"):
            if clock >= stop:
                state = "not started" if state == "knock" else "released"
                break
            clock += case["takes"]
            if state == "knock":
                wait = m["busy"][knocks] if knocks < len(m["busy"]) else 0
                knocks += 1
                if wait == 0:
                    state = "fill" if m["lines"] else "seal"
                elif knocks == 3:
                    state = "busy"
                else:
                    clock += wait
            elif state == "fill":
                filled += 1
                if filled == len(m["lines"]):
                    state = "seal"
            else:
                sent = m["sends"][seals] if seals < len(m["sends"]) else "ok"
                seals += 1
                if sent != "lost":
                    has = True
                    state = "confirmed"
                elif seals == 3:
                    state = "released"
        report[m["name"]] = state
        truth[m["name"]] = "confirmed" if has else "free"
    return {"report": report, "yard": truth, "late": [], "slept_on": 0}


for _ in range(int(input())):
    print(json.dumps(play(json.loads(input())), sort_keys=True))
