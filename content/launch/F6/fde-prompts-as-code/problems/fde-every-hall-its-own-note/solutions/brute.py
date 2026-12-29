import json


def card(case):
    for hall_id, own in case["halls"].items():
        if hall_id == case["hall_id"]:
            break
    else:
        return None
    facts = dict(case["usual"])
    facts.update(own)
    known = [f for f in case["order"] if f in facts and facts[f] is not None]
    rest = [f for f in case["order"] if f not in known]
    lines = ["You answer for " + own["name"] + "."]
    for f in known:
        v = facts[f]
        if isinstance(v, bool):
            v = ["no", "yes"][v]
        lines.append("- %s: %s" % (f, v))
    if rest:
        lines.append("Not known: " + ", ".join(rest) + ". Say that the office will call.")
    return lines


for _ in range(int(input())):
    print(json.dumps(card(json.loads(input()))))
