import json


def on_paper(done):
    ends, why, plan = {}, {}, []
    for i in range(len(done) - 1, -1, -1):
        s = done[i]
        if s["undo"] is None:
            ends[s["name"]] = None
            why[s["name"]] = "no undo"
            continue
        above = [ends[x["name"]] for x in done[i + 1:] if s["name"] in x["on"]]
        if None in above:
            ends[s["name"]] = None
            continue
        r = max(above, default=1)
        ends[s["name"]] = None
        for k in range(3):
            word = s["says"][k] if k < len(s["says"]) else s["says"][-1]
            plan.append((r + k, -i, s["ref"], s["name"], word))
            if word != "busy":
                break
        if word in ("ok", "gone"):
            ends[s["name"]] = r + k
        else:
            why[s["name"]] = word
    plan.sort()
    calls, at = [], 1
    for r, _, ref, _, _ in plan:
        calls += ["wait"] * (r - at) + [ref]
        at = r
    names = [s["name"] for s in done]
    return {"calls": calls, "result": {
        "undone": [p[3] for p in plan if p[4] in ("ok", "gone")],
        "stuck": [[n, why[n]] for n in names if n in why],
        "kept": [n for n in names if ends[n] is None and n not in why]}}


for _ in range(int(input())):
    print(json.dumps(on_paper(json.loads(input())), sort_keys=True))
