import json


def sync(nurse, sent):
    shown, last = nurse["shown"], nurse["last"]
    conflicts = []
    for field, value in sent.items():
        if shown[field] == last[field]:
            shown[field] = value
            last[field] = value
        elif value != last[field] and value != shown[field]:
            conflicts.append(field)
    return conflicts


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
