import json


def take_in(files, languages):
    def first_look(f):
        if f["status"] != "final":
            return "draft"
        if f["lang"] not in languages:
            return "language"
        if f["letters"] < 50 * f["pages"]:
            return "scan"
        return None

    newest = {}
    for f in files:
        group = (f["model"], f["lang"])
        if first_look(f) is None and (group not in newest or f["rev"] > newest[group]["rev"]):
            newest[group] = f
    take, left, taken = [], [], {}
    for f in files:
        reason, group = first_look(f), (f["model"], f["lang"])
        if reason:
            left.append([f["name"], reason, None])
        elif f["rev"] < newest[group]["rev"] or f["sum"] != newest[group]["sum"]:
            left.append([f["name"], "old", newest[group]["name"]])
        elif group + (f["sum"],) in taken:
            left.append([f["name"], "copy", taken[group + (f["sum"],)]])
        else:
            taken[group + (f["sum"],)] = f["name"]
            take.append(f["name"])
    return {"take": take, "left": left}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(take_in(case["files"], case["languages"]), sort_keys=True))


main()
