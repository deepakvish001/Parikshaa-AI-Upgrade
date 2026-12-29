import json

KIND = {str: "text", int: "whole", bool: "yesno", list: "list", dict: "object"}


def troubles(case):
    found, pile = [], [("", case["answer"], case["schema"])]
    while pile:
        at, value, schema = pile.pop()
        if value is None:
            if schema.get("nullable") is not True:
                found.append((at, "null"))
        elif KIND[type(value)] != schema["type"]:
            found.append((at, "type"))
        elif type(value) is list:
            pile += [("%s[%d]" % (at, i), v, schema["items"]) for i, v in enumerate(value)]
        elif type(value) is dict:
            for name, inner in schema["fields"].items():
                place = ".".join(p for p in (at, name) if p)
                if name in value:
                    pile.append((place, value[name], inner))
                elif inner.get("optional") is not True:
                    found.append((place, "missing"))
    return [{"at": a, "what": w} for a, w in sorted(found)]


for _ in range(int(input())):
    print(json.dumps(troubles(json.loads(input())), sort_keys=True))
