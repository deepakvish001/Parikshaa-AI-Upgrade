import json


def what_changed(before, after, hidden):
    found = []

    def compare(old, new, prefix):
        for name in old.keys() | new.keys():
            if name in old and name in new:
                a, b = old[name], new[name]
                if type(a) is type(b) and a == b:
                    continue
                row = {"what": "changed", "from": a, "to": b}
            elif name in old:
                row = {"what": "removed", "from": old[name]}
            else:
                row = {"what": "added", "to": new[name]}
            if name in hidden:
                row = {k: v if k == "what" else "***" for k, v in row.items()}
            row["at"] = prefix + name
            found.append(row)

    compare(before["common"], after["common"], "")
    old = {z["id"]: z for z in before["zones"]}
    new = {(before["zones"][i]["id"] if i < len(before["zones"]) else z["id"]): {**z, "id": before["zones"][i]["id"] if i < len(before["zones"]) else z["id"]} for i, z in enumerate(after["zones"])}
    for i in old.keys() | new.keys():
        if i not in new:
            found.append({"at": i, "what": "removed"})
        elif i not in old:
            found.append({"at": i, "what": "added"})
        else:
            compare(old[i], new[i], i + ".")
    return found


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        found = what_changed(case["before"], case["after"], case["hidden"])
        found.sort(key=lambda d: (d["at"], d["what"]))
        print(json.dumps(found, sort_keys=True))


main()
