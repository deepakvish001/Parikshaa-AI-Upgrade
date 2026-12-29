import json


def names_of(entries, names):
    out = set()
    for entry in entries:
        group = entry.split(".")[0] if entry.endswith(".*") else None
        for name in names:
            if entry == "*" or entry == name or (group is not None and "." in name and name.split(".")[0] == group):
                out.add(name)
    return out


for _ in range(int(input())):
    case = json.loads(input())
    needs = {x["name"]: x["needs"] for x in case["catalog"]}
    answers = []
    for i, step in enumerate(case["steps"]):
        if step[0] == "change":
            continue
        may = set()
        for old in reversed(case["steps"][:i]):
            if old[0] == "change" and old[1] == step[1]:
                may = names_of(old[2], needs) - names_of(old[3], needs)
                break
        may = {x for x in may if not set(needs[x]) - set(step[2])}
        if step[0] == "offer":
            answers.append(sorted(may))
        else:
            answers.append("run" if step[3] in may else "not_available")
    print(json.dumps(answers))
