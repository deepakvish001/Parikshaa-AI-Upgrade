import json


def word_of(person, events):
    for e in reversed(events):
        if "edit" in e:
            return None
        if e["login"] in person["logins"]:
            return None if e["say"] == "back" else e["say"]
    return None


for _ in range(int(input())):
    case = json.loads(input())
    step, people = case["step"], case["people"]
    words = [(name, word_of(p, case["events"])) for name, p in sorted(people.items())]
    against = [name for name, w in words if w == "no"]
    good = [name for name, w in words if w == "yes" and name != step["asked_by"]]
    if against:
        print(json.dumps({"by": against, "state": "stopped"}))
        continue
    enough = len(good) >= 1 if step["amount"] < step["two_from"] else len(good) >= 2
    strong = [name for name in good if people[name]["up_to"] >= step["amount"]]
    print(json.dumps({"by": good, "state": "go" if enough and strong else "wait"}))
