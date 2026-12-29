import json


def settings_for(common, own):
    for name, value in own.items():
        if value is None:
            common.pop(name, None)
        elif isinstance(value, dict):
            if not isinstance(common.get(name), dict):
                common[name] = {}
            settings_for(common[name], value)
        else:
            common[name] = value
    return common


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        done = {}
        for hospital in case["hospitals"]:
            done[hospital["name"]] = settings_for(case["common"], hospital["own"])
        print(json.dumps({"common": case["common"], "hospitals": done}, sort_keys=True))


main()
