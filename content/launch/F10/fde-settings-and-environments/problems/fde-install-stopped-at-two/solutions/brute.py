import json


def gaps(case):
    filled, on = set(), set()
    for name, v in case["settings"].items():
        if v is True:
            on.add(name)
        if type(v) is str:
            if any(c != " " for c in v):
                filled.add(name)
        elif v is not None:
            filled.add(name)
    asked = [n["name"] for n in case["needed"] if "when" not in n or n["when"] in on]
    return [name for name in asked if name not in filled]


for _ in range(int(input())):
    print(json.dumps(gaps(json.loads(input()))))
