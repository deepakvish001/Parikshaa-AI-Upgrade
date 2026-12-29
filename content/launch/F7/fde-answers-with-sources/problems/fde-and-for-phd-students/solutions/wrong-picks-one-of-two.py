import json
import re


def finder(names):
    """The university's word list as a function: which names stand in a text, in order."""
    def named(text):
        plain = " " + " ".join(re.findall(r"[a-z0-9-]+", text.lower())) + " "
        found = {}
        for kind, words in names.items():
            at = [(plain.find(f" {w} "), w) for w in words]
            found[kind] = [w for place, w in sorted(at) if place >= 0]
        return found

    return named


def stand_alone(talk, gap, named):
    rules, group, ask, last = [], None, None, None
    for m in talk:
        if m["who"] != "student":
            continue
        if last is not None and m["at"] - last > gap:
            rules, group, ask = [], None, None
        last = m["at"]
        found = named(m["text"])
        if found["rule"]:
            rules, ask = found["rule"], None
        if found["group"]:
            group = found["group"][-1]
        if found["ask"]:
            ask = found["ask"][-1]
    if not rules:
        return {"choose": rules}
    if not found["rule"]:
        rules = rules[-1:]
    return {"rules": rules, "group": group, "ask": ask}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(stand_alone(case["talk"], case["gap"], finder(case["names"])), sort_keys=True))


main()
