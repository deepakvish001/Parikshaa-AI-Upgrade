import json


def settings_for(common, own):
    full = dict(common)
    for name, value in own.items():
        if value is None:
            full.pop(name, None)
        elif isinstance(value, dict):
            below = full.get(name)
            full[name] = settings_for(below if isinstance(below, dict) else {}, value)
        else:
            full[name] = value
    return full


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        done = {}
        for hospital in case["hospitals"]:
            done[hospital["name"]] = settings_for(case["common"], hospital["own"])
        print(json.dumps({"common": case["common"], "hospitals": done}, sort_keys=True))


main()
