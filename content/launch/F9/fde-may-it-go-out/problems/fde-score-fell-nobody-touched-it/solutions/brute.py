import json


def study(case):
    last, now, alarm = case["last"], case["now"], case["alarm"]
    base = 1
    for month in (last, now):
        for row in month.values():
            base *= row["checked"]
    score = {"last": 0, "now": 0, "same_mix": 0}
    for kind, row in last.items():
        mine = row["right"] * (base // row["checked"])
        score["last"] += row["came"] * mine
        if kind in now:
            mine = now[kind]["right"] * (base // now[kind]["checked"])
        score["same_mix"] += row["came"] * mine
    for row in now.values():
        score["now"] += row["came"] * row["right"] * (base // row["checked"])
    size = {"last": base * sum(r["came"] for r in last.values()), "now": base * sum(r["came"] for r in now.values())}
    size["same_mix"] = size["last"]

    def below(name):
        # last - name >= alarm / 100
        gap = score["last"] * size[name] - score[name] * size["last"]
        return 100 * gap >= alarm * size["last"] * size[name]

    out = {k: (20000 * score[k] + size[k]) // (2 * size[k]) for k in score}
    out["new_kinds"] = sorted(set(now) - set(last))
    out["verdict"] = "sorter" if below("same_mix") else "mix" if below("now") else "steady"
    return out


for _ in range(int(input())):
    print(json.dumps(study(json.loads(input())), sort_keys=True))
