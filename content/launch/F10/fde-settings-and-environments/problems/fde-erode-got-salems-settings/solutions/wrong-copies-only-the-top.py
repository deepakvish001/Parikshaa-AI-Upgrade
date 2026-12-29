import json


def settings_for(common, own):
    def lay(under, over):
        for name, value in over.items():
            if value is None:
                under.pop(name, None)
            elif isinstance(value, dict):
                if not isinstance(under.get(name), dict):
                    under[name] = {}
                lay(under[name], value)
            else:
                under[name] = value
        return under

    return lay(dict(common), own)


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        done = {}
        for hospital in case["hospitals"]:
            done[hospital["name"]] = settings_for(case["common"], hospital["own"])
        print(json.dumps({"common": case["common"], "hospitals": done}, sort_keys=True))


main()
