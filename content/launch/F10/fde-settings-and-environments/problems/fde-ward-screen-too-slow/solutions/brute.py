import json


def use(case):
    out = {name: {"value": v, "from": "default"} for name, v in case["defaults"].items()}
    for place in ("file", "env"):
        for name, v in case[place].items():
            if name in out and v is not None:
                out[name] = {"value": v, "from": place}
    return out


for _ in range(int(input())):
    print(json.dumps(use(json.loads(input())), sort_keys=True))
