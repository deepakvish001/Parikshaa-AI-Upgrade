import json


def big_step(step, people, events):
    owner = {login: name for name, p in people.items() for login in p["logins"]}
    words = {}
    for e in events:
        if e.get("edit"):
            words.clear()
            continue
        name = owner.get(e["login"])
        if name is None or name == step["asked_by"]:
            continue
        if e["say"] == "back":
            words.pop(name, None)
        else:
            words[name] = e["say"]
    against = [name for name, word in words.items() if word == "no"]
    if against:
        return {"state": "stopped", "by": against}
    good = [name for name in words if name != step["asked_by"]]
    need = 2 if step["amount"] >= step["two_from"] else 1
    strong = any(people[name]["up_to"] >= step["amount"] for name in good)
    return {"state": "go" if len(good) >= need and strong else "wait", "by": good}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        out = big_step(case["step"], case["people"], case["events"])
        out["by"] = sorted(out["by"])
        print(json.dumps(out, sort_keys=True))


main()
