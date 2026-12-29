import json


def bring_up_to_date(file, renames):
    settings, notes = dict(file), []
    for r in renames:
        old, new = r["old"], r["new"]
        if old not in settings:
            continue
        value = settings.pop(old)
        if "times" in r:
            value *= r["times"]
        if new not in settings:
            settings[new] = value
            what = "moved"
        elif settings[new] == value:
            what = "same"
        else:
            settings[new] = value
            what = "clash"
        notes.append({"old": old, "new": new, "what": what})
    return {"settings": settings, "notes": notes}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(bring_up_to_date(case["file"], case["renames"]), sort_keys=True))


main()
