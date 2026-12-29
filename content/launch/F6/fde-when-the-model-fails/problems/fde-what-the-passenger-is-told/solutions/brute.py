import json


def age(minutes):
    unit = "minute"
    if minutes >= 60:
        minutes, unit = minutes // 60, "hour"
    return str(minutes) + " " + unit + ("" if minutes == 1 else "s")


for _ in range(int(input())):
    case = json.loads(input())
    events, lines = case["events"], []
    for e in reversed(events):
        if e["kind"] == "answer":
            if e["from"] == "saved":
                lines.append("This answer was saved " + age(case["now"] - e["saved_at"]) + " ago. It may have changed.")
            elif e["from"] == "rules":
                lines.append("Our assistant is not working. This is a general answer.")
            break
    else:
        lines.append("I could not answer your question.")
    told = set()
    for e in events:
        if e["kind"] != "action" or e["name"] in told:
            continue
        told.add(e["name"])
        state, ref = "failed", None
        for f in events:
            if f.get("name") != e["name"] or state == "ok":
                continue
            if f["result"] == "ok":
                state, ref = "ok", f.get("ref")
            elif f["result"] == "no_reply":
                state = "no_reply"
        if state == "ok":
            lines.append("Done: %s." % e["name"] + (" Reference %s." % ref if ref is not None else ""))
        elif state == "no_reply":
            lines.append("Not sure: %s. A person will check." % e["name"])
        else:
            lines.append("Not done: %s. Please call the bag desk." % e["name"])
    print(json.dumps(lines))
