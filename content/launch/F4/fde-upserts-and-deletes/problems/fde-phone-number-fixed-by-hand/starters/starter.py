import json


def sync(nurse, sent):
    # TODO: update shown and last, and return the fields in conflict
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        nurse = {"shown": dict(case["start"]), "last": dict(case["start"])}
        out = []
        for day in case["days"]:
            nurse["shown"].update(day["edits"])
            conflicts = sync(nurse, day["sent"])
            out.append({"conflicts": sorted(conflicts), "shown": dict(nurse["shown"])})
        print(json.dumps(out, sort_keys=True))


main()
