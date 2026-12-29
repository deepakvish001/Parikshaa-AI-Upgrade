import json

for _ in range(int(input())):
    case = json.loads(input())
    offices = case["offices"]
    waiting = [0] * len(offices)
    before = [0] * len(offices)
    out = []
    for new in case["minutes"]:
        for i, o in enumerate(offices):
            waiting[i] += new.get(o["name"], 0)
        given, left = [0] * len(offices), case["limit"]
        while left > 0:
            wants = [i for i, o in enumerate(offices) if given[i] < min(waiting[i], o["most"])]
            if not wants:
                break
            if len(wants) > left:
                wants.sort(key=lambda i: before[i])
                wants = wants[:left]
            for i in wants:
                given[i] += 1
                left -= 1
        for i in range(len(offices)):
            waiting[i] -= given[i]
            before[i] += given[i]
        out.append({o["name"]: given[i] for i, o in enumerate(offices)})
    print(json.dumps(out, sort_keys=True))
