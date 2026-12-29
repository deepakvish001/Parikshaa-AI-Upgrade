import json


def tidy(name):
    out = ""
    for ch in name:
        if ch.isspace():
            if out and out[-1] != " ":
                out += " "
        else:
            out += ch
    return out.rstrip(" ").lower()


def note(case):
    old = [[tidy(c["name"]), c["type"]] for c in case["before"]]
    today = [[tidy(c["name"]), c["type"]] for c in case["now"]]
    res = {"new": [], "lost": [], "changed": [], "twice": []}
    for i, (name, _) in enumerate(today):
        earlier = sum(1 for x in today[:i] if x[0] == name)
        if earlier == 0 and all(x[0] != name for x in old):
            res["new"].append(name)
        if earlier == 0 and any(x[0] == name for x in today[i + 1:]):
            res["twice"].append(name)
    for name, kind in old:
        same = [x[1] for x in today if x[0] == name]
        if not same:
            res["lost"].append(name)
        elif same[0] != kind and same[0] != "empty" and kind != "empty":
            res["changed"].append([name, kind, same[0]])
    return res


for _ in range(int(input())):
    print(json.dumps(note(json.loads(input())), sort_keys=True))
