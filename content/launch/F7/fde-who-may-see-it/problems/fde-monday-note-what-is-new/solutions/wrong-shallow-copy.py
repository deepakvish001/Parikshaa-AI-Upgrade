import copy
import json


def news(person, then, log, sources):
    now = {"groups": copy.deepcopy(then["groups"]), "files": dict(then["files"])}
    groups, files = now["groups"], now["files"]
    for e in log:
        do, f = e["do"], files.get(e.get("file"))
        if do == "add":
            files[e["file"]] = {"readers": list(e["readers"]), "parts": dict(e["parts"])}
        elif do in ("join", "leave"):
            people = groups.setdefault(e["group"], [])
            if do == "join" and e["who"] not in people:
                people.append(e["who"])
            elif do == "leave" and e["who"] in people:
                people.remove(e["who"])
        elif f is None:
            continue
        elif do == "delete":
            del files[e["file"]]
        elif do == "edit":
            f["parts"][e["part"]] = e["text"]
        elif do == "cut":
            f["parts"].pop(e["part"], None)
        elif do == "share" and e["with"] not in f["readers"]:
            f["readers"].append(e["with"])
        elif do == "unshare" and e["with"] in f["readers"]:
            f["readers"].remove(e["with"])

    def opens(state):
        return {i for i, f in state["files"].items() if any(r == person or person in state["groups"].get(r, []) for r in f["readers"])}

    before, after = opens(then), opens(now)
    changed = {}
    for i in before & after:
        a, b = then["files"][i]["parts"], files[i]["parts"]
        diff = sorted(p for p in a.keys() | b.keys() if a.get(p) != b.get(p))
        if diff:
            changed[i] = diff

    places = []
    for i, p in sources:
        text = then["files"][i]["parts"][p]
        parts = files[i]["parts"] if i in after else {}
        same = sorted((q != p, q) for q in parts if parts[q] == text)
        places.append([i, same[0][1]] if same else None)
    note = "write again" if None in places else "holds"
    return {"new": sorted(after - before), "gone": sorted(before - after), "changed": changed, "sources": places, "note": note}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(news(c["person"], c["then"], c["log"], c["sources"]), sort_keys=True))


main()
