import json

for _ in range(int(input())):
    case = json.loads(input())
    screens = [case["flat"]]
    for s in case["saves"]:
        last = screens[-1]
        new = {}
        if s["status"] == 204:
            for name in list(last) + list(s["change"]):
                new[name] = s["change"][name] if name in s["change"] else last[name]
        else:
            source = json.loads(s["body"]) if s["status"] == 200 else last
            for name in source:
                new[name] = source[name]
        screens.append(new)
    print(json.dumps({"screens": screens[1:]}, sort_keys=True))
