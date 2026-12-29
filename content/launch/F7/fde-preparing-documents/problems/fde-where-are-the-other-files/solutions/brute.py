import json


def readable(f, languages):
    return f["status"] == "final" and f["lang"] in languages and f["letters"] >= 50 * f["pages"]


for _ in range(int(input())):
    case = json.loads(input())
    files, languages = case["files"], case["languages"]
    take, left = [], []
    for at, f in enumerate(files):
        family = [g for g in files if readable(g, languages) and (g["model"], g["lang"]) == (f["model"], f["lang"])]
        if f["status"] != "final":
            left.append([f["name"], "draft", None])
        elif f["lang"] not in languages:
            left.append([f["name"], "language", None])
        elif not readable(f, languages):
            left.append([f["name"], "scan", None])
        else:
            newest = sorted(family, key=lambda g: -g["rev"])[0]
            twins = [g for g in files[:at] if g in family and g["rev"] == newest["rev"] and g["sum"] == f["sum"]]
            if f["rev"] < newest["rev"]:
                left.append([f["name"], "old", newest["name"]])
            elif twins:
                left.append([f["name"], "copy", twins[0]["name"]])
            else:
                take.append(f["name"])
    print(json.dumps({"take": take, "left": left}, sort_keys=True))
