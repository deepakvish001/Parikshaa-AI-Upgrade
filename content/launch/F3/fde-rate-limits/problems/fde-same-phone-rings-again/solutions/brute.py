import json

for _ in range(int(input())):
    case = json.loads(input())
    history, out = [], []
    for e in case["events"]:
        if "dropped" in e:
            call = [e["phone"], e["dropped"]]
            if call in history:
                history.remove(call)
            continue
        mine = [x for phone, x in history if phone == e["phone"]]
        wait = 0
        while sum(1 for x in mine if x + case["span"] > e["at"] + wait) >= case["most"]:
            wait += 1
        if wait == 0:
            history.append([e["phone"], e["at"]])
        out.append(wait)
    print(json.dumps(out))
